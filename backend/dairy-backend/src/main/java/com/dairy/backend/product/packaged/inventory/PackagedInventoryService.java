package com.dairy.backend.product.packaged.inventory;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.dashboard.dto.StockSummaryResponse;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.milk.MilkType;
import com.dairy.backend.product.ProductType;
import com.dairy.backend.product.StockSource;
import com.dairy.backend.product.packaged.inventory.dto.*;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import com.dairy.backend.product.packaged.type.PackagedProductTypeRepository;
import com.dairy.backend.product.transaction.dto.ProductTransactionRequest;
import com.dairy.backend.product.transaction.ProductTransactionService;
import com.dairy.backend.product.transaction.TransactionType;
import com.dairy.backend.stock.adjustment.StockAdjustmentService;
import com.dairy.backend.stock.adjustment.dto.StockAdjustmentRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class PackagedInventoryService {

    private final PackagedInventoryRepository repository;
    private final PackagedInventoryTransactionRepository transactionRepository;
    private final PackagedProductTypeRepository packagedTypeRepository;
    private final StockAdjustmentService stockAdjustmentService;
    private final UserRepository userRepository;

    // 🔥 NEW (IMPORTANT)
    private final ProductTransactionService productTransactionService;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    // 🔥 ADD STOCK (CREATE LOT + RAW DEDUCTION)
    public void addStock(PackagedInventoryTransactionRequest request) {

        User user = getCurrentUser();

        PackagedProductType type = packagedTypeRepository.findById(request.getPackagedTypeId())
                .orElseThrow(() -> new BadRequestException("Packaged type not found"));

        if (!type.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        if (request.getQuantity() <= 0) {
            throw new BadRequestException("Invalid quantity");
        }

        double totalUnits = request.getQuantity();
        double unitSize = type.getUnitSize();
        double totalConsumption = totalUnits * unitSize;

        // =====================================================
        // 🔥 ROUTING BASED ON STOCK SOURCE (SINGLE SOURCE OF TRUTH)
        // =====================================================

        StockSource source = type.getStockSource();

        if (source == StockSource.MILK) {

            if (request.getMilkType() == null) {
                throw new BadRequestException("Milk type is required (COW / BUFFALO)");
            }

            MilkType milkType = request.getMilkType();

            double availableMilk = stockAdjustmentService.getAvailableMilk(user, milkType);

            if (totalConsumption > availableMilk) {
                throw new BadRequestException("Not enough milk available");
            }

            StockAdjustmentRequest milkRequest = new StockAdjustmentRequest();
            milkRequest.setType(milkType);
            milkRequest.setQuantity(totalConsumption);
            milkRequest.setReason("Used for packaging: " + type.getName());
            milkRequest.setDate(LocalDate.now());

            stockAdjustmentService.addAdjustment(milkRequest);
        }

        else if (source == StockSource.RAW_PRODUCT) {

            ProductType product = type.getProduct();

            ProductTransactionRequest rawRequest = new ProductTransactionRequest();
            rawRequest.setProductId(product.getId());
            rawRequest.setType(TransactionType.OUT);
            rawRequest.setQuantity(totalConsumption);
            rawRequest.setReason("Used for packaging: " + type.getName());
            rawRequest.setDate(LocalDate.now());

            productTransactionService.add(rawRequest);
        }

        else {
            throw new BadRequestException("Invalid stock source");
        }

        // =====================================================
        // 🔥 CREATE LOT
        // =====================================================

        String lotId = "LOT-" + type.getId() + "-" + System.currentTimeMillis();

        LocalDate today = LocalDate.now();
        LocalDate expiry = today.plusDays(type.getShelfLifeDays());

        PackagedInventory inventory = PackagedInventory.builder()
                .packagedType(type)
                .lotId(lotId)
                .totalUnits(request.getQuantity())
                .remainingUnits(request.getQuantity())
                .productionDate(today)
                .expiryDate(expiry)
                .user(user)
                .build();

        repository.save(inventory);

        transactionRepository.save(
                PackagedInventoryTransaction.builder()
                        .packagedType(type)
                        .lotId(lotId)
                        .type(TransactionType.IN)
                        .quantity(request.getQuantity())
                        .reason("PRODUCTION")
                        .date(today)
                        .user(user)
                        .build()
        );
    }

    // 🔴 REMOVE STOCK (ONLY PACKAGED)
    @Transactional
    public void removeStock(PackagedInventoryTransactionRequest request) {

        User user = getCurrentUser();

        if (request.getLotId() == null) {
            throw new BadRequestException("Lot ID required");
        }

        if (request.getQuantity() <= 0) {
            throw new BadRequestException("Invalid quantity");
        }

        PackagedInventory lot = repository
                .findByLotIdAndUserId(request.getLotId(), user.getId())
                .orElseThrow(() -> new BadRequestException("Lot not found"));

        // 🔥 CRITICAL FIX — fresh value check
        int remaining = lot.getRemainingUnits();

        if (request.getQuantity() > remaining) {
            throw new BadRequestException(
                    "Not enough stock. Available: " + remaining
            );
        }

        // 🔥 Deduct safely
        lot.setRemainingUnits(remaining - request.getQuantity());

        repository.save(lot); // MUST save before transaction

        // 🔥 Save transaction
        transactionRepository.save(
                PackagedInventoryTransaction.builder()
                        .packagedType(lot.getPackagedType())
                        .lotId(lot.getLotId())
                        .type(TransactionType.OUT)
                        .quantity(request.getQuantity())
                        .reason(request.getReason() == null ? "REMOVED" : request.getReason())
                        .date(LocalDate.now())
                        .user(user)
                        .build()
        );
    }

    // 🔥 SUMMARY (CARDS)
    @Transactional(readOnly = true)
    public List<PackagedInventorySummaryResponse> getSummary() {

        User user = getCurrentUser();

        List<Object[]> raw = repository.getSummary(user.getId());

        Map<Long, Integer> stockMap = new HashMap<>();

        for (Object[] row : raw) {
            Long typeId = (Long) row[0];
            Number sum = (Number) row[1]; // 🔥 FIX (important)

            stockMap.put(typeId, sum != null ? sum.intValue() : 0);
        }

        List<PackagedProductType> types =
                packagedTypeRepository.findByUserId(user.getId());

        return types.stream().map(type -> {

            int available = stockMap.getOrDefault(type.getId(), 0);

            String unit = type.getProduct().getStockSource() == StockSource.MILK
                    ? "L"
                    : "g";

            return new PackagedInventorySummaryResponse(
                    type.getId(),
                    type.getName(),
                    type.getProduct().getName(),
                    type.getUnitSize(),
                    unit,
                    type.getPrice(),
                    available,
                    type.getImageUrl()
            );

        }).toList();
    }

    // 🔥 TRANSACTIONS
    public Page<PackagedInventoryTransactionResponse> getTransactions(
            int page,
            int size,
            int year,
            int month,
            TransactionType type,
            Long packagedTypeId,
            String search
    ) {

        User user = getCurrentUser();

        Pageable pageable = PageRequest.of(page, size);

        LocalDate startDate = LocalDate.of(year, month, 1);
        LocalDate endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());

        return transactionRepository.searchTransactions(
                user.getId(),
                type,
                packagedTypeId,
                search == null ? "" : search,
                startDate,
                endDate,
                pageable
        ).map(PackagedInventoryTransactionMapper::toResponse);
    }

    @Transactional
    public void removeStockForSale(Long packagedTypeId, int quantity) {

        User user = getCurrentUser();

        List<PackagedInventory> lots =
                repository.findByUserIdAndPackagedTypeIdOrderByProductionDateAsc(
                        user.getId(), packagedTypeId
                );

        int remainingToDeduct = quantity;

        for (PackagedInventory lot : lots) {

            if (remainingToDeduct <= 0) break;

            int available = lot.getRemainingUnits();

            if (available <= 0) continue;

            int deduct = Math.min(available, remainingToDeduct);

            lot.setRemainingUnits(available - deduct);
            repository.save(lot);

            // 🔥 transaction per lot
            transactionRepository.save(
                    PackagedInventoryTransaction.builder()
                            .packagedType(lot.getPackagedType())
                            .lotId(lot.getLotId())
                            .type(TransactionType.OUT)
                            .quantity(deduct)
                            .reason("SALE")
                            .date(LocalDate.now())
                            .user(user)
                            .build()
            );

            remainingToDeduct -= deduct;
        }

        if (remainingToDeduct > 0) {
            throw new BadRequestException("Not enough stock");
        }
    }

    public int getAvailableStock(Long packagedTypeId) {

        User user = getCurrentUser();

        List<Object[]> raw = repository.getSummary(user.getId());

        for (Object[] row : raw) {
            Long typeId = (Long) row[0];
            Number sum = (Number) row[1];

            if (typeId.equals(packagedTypeId)) {
                return sum != null ? sum.intValue() : 0;
            }
        }

        return 0;
    }

    public int getAvailableStockForPublic(Long packagedTypeId) {

        Long userId = 2L;

        Integer stock = repository.getAvailableStock(userId, packagedTypeId);

        return stock != null ? stock : 0;
    }

    public List<PackagedInventorySummaryResponse> getSummaryForPublic() {

        Long userId = 2L; // 🔥 fixed dairy owner

        List<Object[]> raw = repository.getSummary(userId);

        Map<Long, Integer> stockMap = new HashMap<>();

        for (Object[] row : raw) {
            Long typeId = (Long) row[0];
            Number sum = (Number) row[1];
            stockMap.put(typeId, sum != null ? sum.intValue() : 0);
        }

        List<PackagedProductType> types =
                packagedTypeRepository.findByUserId(userId);

        return types.stream().map(type -> {

            int available = stockMap.getOrDefault(type.getId(), 0);

            String unit = type.getProduct().getStockSource() == StockSource.MILK
                    ? "L"
                    : "g";

            return new PackagedInventorySummaryResponse(
                    type.getId(),
                    type.getName(),
                    type.getProduct().getName(),
                    type.getUnitSize(),
                    unit,
                    type.getPrice(),
                    available,
                    type.getImageUrl()
            );

        }).toList();
    }

    @Transactional
    public void removeStockForSalePublic(Long packagedTypeId, int quantity) {

        Long userId = 2L; // 🔥 fixed

        List<PackagedInventory> lots =
                repository.findByUserIdAndPackagedTypeIdOrderByProductionDateAsc(
                        userId, packagedTypeId
                );

        int remainingToDeduct = quantity;

        for (PackagedInventory lot : lots) {

            if (remainingToDeduct <= 0) break;

            int available = lot.getRemainingUnits();

            if (available <= 0) continue;

            int deduct = Math.min(available, remainingToDeduct);

            lot.setRemainingUnits(available - deduct);
            repository.save(lot);

            transactionRepository.save(
                    PackagedInventoryTransaction.builder()
                            .packagedType(lot.getPackagedType())
                            .lotId(lot.getLotId())
                            .type(TransactionType.OUT)
                            .quantity(deduct)
                            .reason("SALE")
                            .date(LocalDate.now())
                            .user(lot.getUser())
                            .build()
            );

            remainingToDeduct -= deduct;
        }

        if (remainingToDeduct > 0) {
            throw new BadRequestException("Not enough stock");
        }
    }

    public long getLowStockItems() {
        User user = getCurrentUser();
        return repository.countLowStockItems(user.getId());
    }

    public List<StockSummaryResponse> getDashboardStockSummary() {

        List<PackagedInventorySummaryResponse> summary = getSummary();

        return summary.stream()
                .map(p -> {

                    String status;

                    if (p.getAvailableUnits() == 0) {
                        status = "OUT_OF_STOCK";
                    } else if (p.getAvailableUnits() < 10) {
                        status = "LOW_STOCK";
                    } else {
                        status = "IN_STOCK";
                    }

                    return new StockSummaryResponse(
                            p.getName(),
                            p.getAvailableUnits(),
                            status
                    );

                })
                .toList();
    }
}
package com.dairy.backend.product.packaged.inventory;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.ProductType;
import com.dairy.backend.product.packaged.inventory.dto.*;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import com.dairy.backend.product.packaged.type.PackagedProductTypeRepository;
import com.dairy.backend.product.transaction.dto.ProductTransactionRequest;
import com.dairy.backend.product.transaction.ProductTransactionService;
import com.dairy.backend.product.transaction.TransactionType;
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

        ProductType product = type.getProduct();

        // 🔥 CHECK IF MILK PACKET (skip deduction)
        boolean isMilkPacket = product.getName().toLowerCase().contains("milk");

        // 🔥 CALCULATE RAW USAGE
        double totalRawUsed = request.getQuantity() * type.getUnitSize();

        // 🔥 STEP 1: DEDUCT RAW STOCK FIRST
        if (!isMilkPacket) {

            ProductTransactionRequest rawDeduction = new ProductTransactionRequest();
            rawDeduction.setProductId(product.getId());
            rawDeduction.setType(TransactionType.OUT);
            rawDeduction.setQuantity(totalRawUsed);
            rawDeduction.setReason("Used for packaging: " + type.getName());
            rawDeduction.setDate(LocalDate.now());

            // ❗ THIS WILL THROW ERROR IF NOT ENOUGH STOCK
            productTransactionService.add(rawDeduction);
        }

        // 🔥 STEP 2: CREATE LOT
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

        // 🔥 STEP 3: SAVE TRANSACTION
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

            String unit = type.getProduct().getName().toLowerCase().contains("milk")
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
}
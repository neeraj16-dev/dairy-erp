package com.dairy.backend.product.transaction;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.ProductType;
import com.dairy.backend.product.ProductTypeRepository;
import com.dairy.backend.product.StockSource;
import com.dairy.backend.product.summary.ProductInventoryResponse;
import com.dairy.backend.product.transaction.dto.ProductTransactionRequest;
import com.dairy.backend.product.transaction.dto.ProductTransactionResponse;
import com.dairy.backend.stock.adjustment.StockAdjustmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductTransactionService {

    private final ProductTransactionRepository repository;
    private final ProductTypeRepository productRepository;
    private final UserRepository userRepository;
    private final StockAdjustmentService stockAdjustmentService;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username).orElseThrow(() -> new BadRequestException("User not found"));
    }

    //  ADD TRANSACTION
    public ProductTransactionResponse add(ProductTransactionRequest request) {

        User user = getCurrentUser();

        ProductType product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new BadRequestException("Product not found"));

        if (!product.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        // 🔥 HANDLE IN (PRODUCTION)
        if (request.getType() == TransactionType.IN) {

            if (request.getMilkType() == null || request.getMilkUsed() == null) {
                throw new BadRequestException("Milk details required for production");
            }

            request.setReason("Production");

            // ✅ MILK CHECK
            double availableMilk = stockAdjustmentService.getAvailableMilk(user, request.getMilkType());

            if (request.getMilkUsed() > availableMilk) {
                throw new BadRequestException("Not enough milk available");
            }
        }

        // 🔥 HANDLE OUT (SELL / DAMAGE)
        if (request.getType() == TransactionType.OUT) {

            if (request.getReason() == null || request.getReason().isBlank()) {
                throw new BadRequestException("Reason required for OUT");
            }

            request.setMilkType(null);
            request.setMilkUsed(null);

            double currentStock = repository.getProductStock(user.getId(), product.getId());

            if (request.getQuantity() > currentStock) {
                throw new BadRequestException("Not enough product stock");
            }
        }

        ProductTransaction t = ProductTransaction.builder()
                .product(product)
                .type(request.getType())
                .quantity(request.getQuantity())
                .milkType(request.getMilkType())
                .milkUsed(request.getMilkUsed())
                .reason(request.getReason())
                .date(request.getDate())
                .user(user)
                .build();

        return ProductTransactionMapper.toResponse(repository.save(t));
    }

    public List<ProductInventoryResponse> getInventorySummary() {

        User user = getCurrentUser();

        List<ProductType> products = productRepository.findByUserId(user.getId());

        return products.stream()
                // 🔥 FILTER OUT MILK
                .filter(p -> p.getStockSource() == StockSource.RAW_PRODUCT)
                .map(product -> {
                    double stock = repository.getProductStock(user.getId(), product.getId());
                    return new ProductInventoryResponse(
                            product.getId(),
                            product.getName(),
                            stock
                    );
                })
                .toList();
    }

    public ProductTransactionResponse update(Long id, ProductTransactionRequest request) {

        User user = getCurrentUser();

        ProductTransaction existing = repository.findById(id)
                .orElseThrow(() -> new BadRequestException("Transaction not found"));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        ProductType product = existing.getProduct();

        // 🔥 HANDLE IN (PRODUCTION)
        if (request.getType() == TransactionType.IN) {

            if (request.getMilkType() == null || request.getMilkUsed() == null) {
                throw new BadRequestException("Milk details required for production");
            }

            request.setReason("Production");

            double availableMilk;

            // ✅ Adjust old milk usage
            if (existing.getType() == TransactionType.IN &&
                    existing.getMilkType() == request.getMilkType()) {

                availableMilk = stockAdjustmentService.getAvailableMilk(user, request.getMilkType())
                        + existing.getMilkUsed();

            } else {
                availableMilk = stockAdjustmentService.getAvailableMilk(user, request.getMilkType());
            }

            if (request.getMilkUsed() > availableMilk) {
                throw new BadRequestException("Not enough milk available");
            }
        }

        // 🔥 HANDLE OUT
        if (request.getType() == TransactionType.OUT) {

            if (request.getReason() == null || request.getReason().isBlank()) {
                throw new BadRequestException("Reason required for OUT");
            }

            request.setMilkType(null);
            request.setMilkUsed(null);

            double currentStock = repository.getProductStock(user.getId(), product.getId());

            // ✅ Adjust previous value
            if (existing.getType() == TransactionType.OUT) {
                currentStock += existing.getQuantity();
            } else {
                currentStock -= existing.getQuantity();
            }

            if (request.getQuantity() > currentStock) {
                throw new BadRequestException("Not enough product stock");
            }
        }

        // 🔥 UPDATE ENTITY
        existing.setType(request.getType());
        existing.setQuantity(request.getQuantity());
        existing.setMilkType(request.getMilkType());
        existing.setMilkUsed(request.getMilkUsed());
        existing.setReason(request.getReason());
        existing.setDate(request.getDate());

        return ProductTransactionMapper.toResponse(repository.save(existing));
    }

    public Page<ProductTransactionResponse> getTransactions(
            int page,
            int size,
            int year,
            int month,
            TransactionType type,
            String search
    ) {
        User user = getCurrentUser();

        Pageable pageable = PageRequest.of(page, size);

        return repository.searchTransactions(
                user.getId(),
                year,
                month,
                type,                         // null = ALL
                search == null ? "" : search,
                pageable
        ).map(ProductTransactionMapper::toResponse);
    }
}

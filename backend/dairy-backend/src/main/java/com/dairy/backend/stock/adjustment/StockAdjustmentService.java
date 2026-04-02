package com.dairy.backend.stock.adjustment;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.milk.MilkCollectionRepository;
import com.dairy.backend.milk.MilkType;
import com.dairy.backend.product.transaction.ProductTransactionRepository;
import com.dairy.backend.product.transaction.TransactionType;
import com.dairy.backend.stock.adjustment.dto.StockAdjustmentRequest;
import com.dairy.backend.stock.adjustment.dto.StockAdjustmentResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class StockAdjustmentService {

    private final StockAdjustmentRepository repository;
    private final UserRepository userRepository;
    private final MilkCollectionRepository milkCollectionRepository;
    private final ProductTransactionRepository productTransactionRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username).orElseThrow();
    }

    // 🔥 ADD (REMOVE STOCK)
    public StockAdjustmentResponse addAdjustment(StockAdjustmentRequest request) {
        User user = getCurrentUser();

        // 🔥 CHECK STOCK BEFORE REMOVING
        double available = getAvailableMilk(user, request.getType());

        if (request.getQuantity() > available) {
            throw new RuntimeException("Not enough milk in stock");
        }

        StockAdjustment adjustment = StockAdjustment.builder()
                .date(request.getDate())
                .type(request.getType())
                .quantity(request.getQuantity())
                .reason(request.getReason())
                .user(user)
                .build();

        return StockAdjustmentMapper.toResponse(repository.save(adjustment));
    }

    // 🔥 GET WITH FILTERS
    public Page<StockAdjustmentResponse> getAdjustments(
            int page,
            int size,
            int year,
            int month,
            MilkType type,
            String search
    ) {
        User user = getCurrentUser();

        Pageable pageable = PageRequest.of(page, size);

        return repository.searchAdjustments(
                user.getId(),
                year,
                month,
                type,
                search == null ? "" : search,
                pageable
        ).map(StockAdjustmentMapper::toResponse);
    }

    // UPDATE
    public StockAdjustmentResponse updateAdjustment(Long id, StockAdjustmentRequest request) {
        User user = getCurrentUser();

        StockAdjustment existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Adjustment not found"));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        double available;

        // 🔥 If SAME TYPE
        if (existing.getType() == request.getType()) {
            available = getAvailableMilk(user, existing.getType()) + existing.getQuantity();
        } else {
            // 🔥 Different type → no need to add old quantity
            available = getAvailableMilk(user, request.getType());
        }

        if (request.getQuantity() > available) {
            throw new RuntimeException("Not enough milk in stock");
        }

        existing.setDate(request.getDate());
        existing.setType(request.getType());
        existing.setQuantity(request.getQuantity());
        existing.setReason(request.getReason());

        return StockAdjustmentMapper.toResponse(repository.save(existing));
    }

    // 🔥 DELETE
    public void deleteAdjustment(Long id) {
        User user = getCurrentUser();

        StockAdjustment adj = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Not found"));

        if (!adj.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        repository.delete(adj);
    }

    // 🔥 CORE: AVAILABLE STOCK CALCULATION
    public double getAvailableMilk(User user, MilkType type) {
        double collected = milkCollectionRepository.sumByUserAndType(user.getId(), type);
        double adjusted = repository.sumByUserAndType(user.getId(), type);
        double usedInProducts = productTransactionRepository
                .sumMilkUsed(user.getId(), type, TransactionType.IN);
        System.out.println("USED MILK: " + usedInProducts);
        return collected - adjusted - usedInProducts;
    }
}

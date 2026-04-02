package com.dairy.backend.stock.summary;

import com.dairy.backend.product.transaction.ProductTransactionRepository;
import com.dairy.backend.product.transaction.TransactionType;
import com.dairy.backend.stock.adjustment.StockAdjustmentRepository;
import com.dairy.backend.stock.summary.dto.StockSummaryResponse;
import org.springframework.stereotype.Service;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.milk.MilkCollectionRepository;
import com.dairy.backend.milk.MilkType;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;


@Service
@RequiredArgsConstructor
public class StockSummaryService {

    private final StockAdjustmentRepository repository;
    private final UserRepository userRepository;
    private final MilkCollectionRepository milkCollectionRepository;
    private final StockAdjustmentRepository stockAdjustmentRepository;
    private final ProductTransactionRepository productTransactionRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username).orElseThrow();
    }

    public StockSummaryResponse getStockSummary() {
        User user = getCurrentUser();

        // 🐄 COW
        double cowCollected = milkCollectionRepository.sumByUserAndType(user.getId(), MilkType.COW);
        double cowAdjusted = stockAdjustmentRepository.sumByUserAndType(user.getId(), MilkType.COW);
        double cowUsed = productTransactionRepository
                .sumMilkUsed(user.getId(), MilkType.COW, TransactionType.IN);

        double cowStock = cowCollected - cowAdjusted - cowUsed;

        // 🐃 BUFFALO
        double buffaloCollected = milkCollectionRepository.sumByUserAndType(user.getId(), MilkType.BUFFALO);
        double buffaloAdjusted = stockAdjustmentRepository.sumByUserAndType(user.getId(), MilkType.BUFFALO);
        double buffaloUsed = productTransactionRepository
                .sumMilkUsed(user.getId(), MilkType.BUFFALO, TransactionType.IN);

        double buffaloStock = buffaloCollected - buffaloAdjusted - buffaloUsed;

        // 🧮 TOTAL
        double total = cowStock + buffaloStock;

        return StockSummaryResponse.builder()
                .cowMilk(cowStock)
                .buffaloMilk(buffaloStock)
                .totalMilk(total)
                .build();
    }
}

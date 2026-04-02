package com.dairy.backend.product.transaction;

import com.dairy.backend.milk.MilkType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface ProductTransactionRepository extends JpaRepository<ProductTransaction, Long> {
    @Query("""
        SELECT COALESCE(SUM(
            CASE WHEN t.type = 'IN' THEN t.quantity ELSE -t.quantity END
        ), 0)
        FROM ProductTransaction t
        WHERE t.user.id = :userId AND t.product.id = :productId
    """)
    double getProductStock(Long userId, Long productId);

    @Query("""
        SELECT COALESCE(SUM(p.milkUsed), 0)
        FROM ProductTransaction p
        WHERE p.user.id = :userId
        AND p.milkType = :type
        AND p.type = :transactionType
    """)
    double sumMilkUsed(Long userId, MilkType type, TransactionType transactionType);

    @Query("""
        SELECT t FROM ProductTransaction t
        WHERE t.user.id = :userId
        AND YEAR(t.date) = :year
        AND MONTH(t.date) = :month
        AND (:type IS NULL OR t.type = :type)
        AND (
            LOWER(t.product.name) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(t.reason) LIKE LOWER(CONCAT('%', :search, '%'))
            OR CAST(t.quantity AS string) LIKE CONCAT('%', :search, '%')
        )
        ORDER BY t.date DESC, t.id DESC
    """)
    Page<ProductTransaction> searchTransactions(
            Long userId,
            int year,
            int month,
            TransactionType type,
            String search,
            Pageable pageable
    );
}
package com.dairy.backend.product.packaged.inventory;

import com.dairy.backend.product.transaction.TransactionType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.Optional;

public interface PackagedInventoryTransactionRepository
        extends JpaRepository<PackagedInventoryTransaction, Long> {

    @Query("""
        SELECT t FROM PackagedInventoryTransaction t
        JOIN t.packagedType pt
        WHERE t.user.id = :userId
        AND (:type IS NULL OR t.type = :type)
        AND (:packagedTypeId IS NULL OR pt.id = :packagedTypeId)
        AND (LOWER(pt.name) LIKE LOWER(CONCAT('%', :search, '%')))
        AND t.date BETWEEN :startDate AND :endDate
        ORDER BY t.date DESC
    """)
    Page<PackagedInventoryTransaction> searchTransactions(
            Long userId,
            TransactionType type,
            Long packagedTypeId,
            String search,
            LocalDate startDate,
            LocalDate endDate,
            Pageable pageable
    );
}

package com.dairy.backend.billings.supplier.pending;

import com.dairy.backend.milk.MilkCollection;
import com.dairy.backend.milk.PaymentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;

public interface SupplierBillingRepository extends JpaRepository<MilkCollection, Long> {

    @Query("""
        SELECT m FROM MilkCollection m
        JOIN m.farmer f
        WHERE f.user.id = :userId
        AND m.status = :status
        AND m.date BETWEEN :startDate AND :endDate
        AND (:farmerId IS NULL OR f.id = :farmerId)
        AND (
            LOWER(f.name) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(f.farmerCode) LIKE LOWER(CONCAT('%', :search, '%'))
        )
    """)
    Page<MilkCollection> searchPendingEntries(
            @Param("userId") Long userId,
            @Param("status") PaymentStatus status,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("farmerId") Long farmerId,
            @Param("search") String search,
            Pageable pageable
    );
}
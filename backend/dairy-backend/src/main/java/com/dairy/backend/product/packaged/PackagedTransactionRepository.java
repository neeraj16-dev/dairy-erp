package com.dairy.backend.product.packaged;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface PackagedTransactionRepository
        extends JpaRepository<PackagedTransaction, Long> {

    @Query("""
        SELECT COALESCE(SUM(
            CASE 
                WHEN t.type = 'IN' THEN t.quantity
                WHEN t.type = 'OUT' THEN -t.quantity
                ELSE 0
            END
        ), 0)
        FROM PackagedTransaction t
        WHERE t.user.id = :userId
        AND t.packagedProduct.id = :productId
    """)
    double getPackagedStock(Long userId, Long productId);
}
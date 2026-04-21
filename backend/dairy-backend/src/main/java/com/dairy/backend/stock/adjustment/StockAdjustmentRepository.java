package com.dairy.backend.stock.adjustment;

import com.dairy.backend.milk.MilkType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface StockAdjustmentRepository extends JpaRepository<StockAdjustment, Long> {
    @Query("""
        SELECT s FROM StockAdjustment s
        WHERE s.user.id = :userId
        AND YEAR(s.date) = :year
        AND MONTH(s.date) = :month
        AND (:type IS NULL OR s.type = :type)
        AND (
            LOWER(s.reason) LIKE LOWER(CONCAT('%', :search, '%'))
            OR CAST(s.quantity AS string) LIKE CONCAT('%', :search, '%')
        )
    """)
    Page<StockAdjustment> searchAdjustments(
            Long userId,
            int year,
            int month,
            MilkType type,
            String search,
            Pageable pageable
    );

    @Query("SELECT COALESCE(SUM(s.quantity),0) FROM StockAdjustment s WHERE s.user.id = :userId AND s.type = :type")
    double sumByUserAndType(Long userId, MilkType type);

    @Query("""
        SELECT COALESCE(SUM(i.quantity), 0)
        FROM OrderItem i
        JOIN i.order o
        WHERE o.status = 'DELIVERED'
        AND (:year IS NULL OR EXTRACT(YEAR FROM o.orderDate) = :year)
        AND (:month IS NULL OR EXTRACT(MONTH FROM o.orderDate) = :month)
    """)
    Long getProductsSold(Integer year, Integer month);
}

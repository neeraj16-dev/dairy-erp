package com.dairy.backend.ecommerce.orders;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByOrderId(Long orderId);

    @Query("""
        SELECT COALESCE(SUM(i.quantity), 0)
        FROM OrderItem i
        JOIN i.order o
        WHERE o.status = 'DELIVERED'
        AND (:year IS NULL OR YEAR(o.orderDate) = :year)
        AND (:month IS NULL OR MONTH(o.orderDate) = :month)
    """)
    long getTotalProductsSold(Integer year, Integer month);

    @Query("""
        SELECT COALESCE(SUM(i.quantity), 0)
        FROM OrderItem i
        JOIN i.order o
        WHERE o.status = 'DELIVERED'
        AND (:year IS NULL OR EXTRACT(YEAR FROM o.orderDate) = :year)
        AND (:month IS NULL OR EXTRACT(MONTH FROM o.orderDate) = :month)
    """)
    Long getProductsSold(Integer year, Integer month);

    @Query("""
        SELECT i.product.name, SUM(i.quantity)
        FROM OrderItem i
        WHERE EXTRACT(YEAR FROM i.order.orderDate) = :year
          AND EXTRACT(MONTH FROM i.order.orderDate) = :month
        GROUP BY i.product.name
    """)
    List<Object[]> getProductDistribution(int year, int month);
}
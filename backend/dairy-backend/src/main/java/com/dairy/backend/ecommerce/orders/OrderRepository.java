package com.dairy.backend.ecommerce.orders;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomerIdOrderByOrderDateDesc(Long customerId);
    @Query("""
        SELECT o FROM Order o
        WHERE o.customer.id = :customerId
        AND (:year IS NULL OR YEAR(o.orderDate) = :year)
        AND (:month IS NULL OR MONTH(o.orderDate) = :month)
        AND (:status IS NULL OR o.status = :status)
        ORDER BY o.orderDate DESC, o.id DESC
    """)
    List<Order> findFilteredOrders(
            Long customerId,
            Integer year,
            Integer month,
            OrderStatus status
    );

    @Query("""
        SELECT o FROM Order o
        WHERE (:year IS NULL OR YEAR(o.orderDate) = :year)
        AND (:month IS NULL OR MONTH(o.orderDate) = :month)
        AND (:status IS NULL OR o.status = :status)
        AND (
            LOWER(o.fullName) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(o.phone) LIKE LOWER(CONCAT('%', :search, '%'))
        )
        ORDER BY o.orderDate DESC, o.id DESC
    """)
    List<Order> findAllFiltered(
            Integer year,
            Integer month,
            OrderStatus status,
            String search
    );

    @Query("""
        SELECT 
            COALESCE(SUM(CASE WHEN o.status = 'DELIVERED' THEN o.totalAmount ELSE 0 END), 0),
            COUNT(o),
            SUM(CASE WHEN o.status = 'ORDERED' THEN 1 ELSE 0 END),
            SUM(CASE WHEN o.status = 'IN_TRANSIT' THEN 1 ELSE 0 END),
            SUM(CASE WHEN o.status = 'DELIVERED' THEN 1 ELSE 0 END)
        FROM Order o
        WHERE (:year IS NULL OR YEAR(o.orderDate) = :year)
        AND (:month IS NULL OR MONTH(o.orderDate) = :month)
    """)
    List<Object[]> getOrderSummary(Integer year, Integer month);
}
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
}
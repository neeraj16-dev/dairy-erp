package com.dairy.backend.ecommerce.orders;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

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
        WHERE (:year IS NULL OR EXTRACT(YEAR FROM o.orderDate) = :year)
        AND (:month IS NULL OR EXTRACT(MONTH FROM o.orderDate) = :month)
        AND (:status IS NULL OR o.status = :status)
        AND (
            :search = '' OR
            LOWER(o.fullName) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(o.phone) LIKE LOWER(CONCAT('%', :search, '%'))
        )
        ORDER BY o.orderDate DESC
    """)
    Page<Order> findAllFiltered(
            @Param("year") Integer year,
            @Param("month") Integer month,
            @Param("status") OrderStatus status,
            @Param("search") String search,
            Pageable pageable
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

    @Query("""
        SELECT COALESCE(SUM(o.totalAmount), 0)
        FROM Order o
        WHERE o.status = 'DELIVERED'
        AND (:year IS NULL OR EXTRACT(YEAR FROM o.orderDate) = :year)
        AND (:month IS NULL OR EXTRACT(MONTH FROM o.orderDate) = :month)
    """)
    Double getTotalRevenue(Integer year, Integer month);

    List<Order> findTop5ByOrderByOrderDateDesc();
}
package com.dairy.backend.billings.supplier.payment;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SupplierPaymentRepository extends JpaRepository<SupplierPayment, Long> {
    Page<SupplierPayment> findByUserId(Long userId, Pageable pageable);
}

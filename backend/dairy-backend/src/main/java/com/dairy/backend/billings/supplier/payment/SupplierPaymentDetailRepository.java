package com.dairy.backend.billings.supplier.payment;


import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface SupplierPaymentDetailRepository extends JpaRepository<SupplierPaymentDetail, Long> {
    List<SupplierPaymentDetail> findByPaymentId(Long paymentId);
}

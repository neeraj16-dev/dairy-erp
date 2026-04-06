package com.dairy.backend.billings.supplier.payment;

import com.dairy.backend.billings.supplier.payment.dto.SupplierPaymentHistoryResponse;

public class SupplierPaymentMapper {

    public static SupplierPaymentHistoryResponse toHistory(SupplierPayment p) {
        return SupplierPaymentHistoryResponse.builder()
                .paymentId(p.getId())
                .farmerName(p.getFarmer().getName())
                .farmerCode(p.getFarmer().getFarmerCode())
                .totalAmount(p.getTotalAmount())
                .paymentMethod(p.getPaymentMethod())
                .referenceId(p.getReferenceId())
                .paymentDate(p.getPaymentDate())
                .build();
    }
}

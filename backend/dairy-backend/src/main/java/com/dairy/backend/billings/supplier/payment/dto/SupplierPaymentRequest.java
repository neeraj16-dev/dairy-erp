package com.dairy.backend.billings.supplier.payment.dto;

import lombok.Data;

import java.util.List;

@Data
public class SupplierPaymentRequest {

    private List<Long> milkCollectionIds;

    private String paymentMethod; // CASH / UPI / BANK

    // 🔥 optional fields (validated later)
    private String upiId;
    private String bankAccountNumber;
    private String ifscCode;
    private String referenceId;
}

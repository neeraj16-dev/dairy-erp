package com.dairy.backend.billings.supplier.payment.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class SupplierPaymentHistoryResponse {

    private Long paymentId;
    private String farmerName;
    private String farmerCode;
    private double totalAmount;
    private String paymentMethod;
    private String referenceId;
    private LocalDate paymentDate;
}

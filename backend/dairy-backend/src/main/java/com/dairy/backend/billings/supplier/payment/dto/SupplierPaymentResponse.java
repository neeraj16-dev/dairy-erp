package com.dairy.backend.billings.supplier.payment.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class SupplierPaymentResponse {

    private Long paymentId;
    private String farmerName;
    private double totalAmount;
    private String paymentMethod;
    private LocalDate paymentDate;
}

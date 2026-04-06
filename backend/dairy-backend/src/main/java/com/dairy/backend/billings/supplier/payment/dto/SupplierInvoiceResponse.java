package com.dairy.backend.billings.supplier.payment.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
public class SupplierInvoiceResponse {

    private Long paymentId;
    private String farmerName;
    private String paymentMethod;
    private LocalDate date;
    private double totalAmount;

    private List<SupplierInvoiceEntry> entries;
}

package com.dairy.backend.billings.supplier.pending.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class SupplierBillingResponse {

    private Long id;
    private LocalDate date;

    private String farmerName;
    private String farmerCode;

    private String type;
    private double quantity;
    private double fat;
    private double rate;
    private double totalAmount;

    private String status;
}
package com.dairy.backend.billings.supplier.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDate;

@Data
@AllArgsConstructor
public class SupplierInvoiceEntry {
    private LocalDate date;
    private String type;
    private double quantity;
    private double fat;
    private double rate;
    private double amount;
}

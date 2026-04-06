package com.dairy.backend.product.packaged.dto;

import com.dairy.backend.product.transaction.TransactionType;
import lombok.Data;

import java.time.LocalDate;

@Data
public class PackagedTransactionRequest {

    private Long packagedProductId;
    private TransactionType type;
    private int quantity;
    private String reason;
    private LocalDate date;
}

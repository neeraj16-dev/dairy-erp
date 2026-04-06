package com.dairy.backend.product.packaged.dto;

import com.dairy.backend.product.transaction.TransactionType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class PackagedTransactionResponse {

    private Long id;
    private String packagedName;
    private TransactionType type;
    private int quantity;
    private String reason;
    private LocalDate date;
}

package com.dairy.backend.product.packaged.inventory.dto;

import com.dairy.backend.product.transaction.TransactionType;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PackagedInventoryTransactionResponse {

    private Long id;

    private Long packagedTypeId;
    private String packagedTypeName;

    private String lotId;

    private TransactionType type;

    private int quantity;

    private String reason;

    private LocalDate date;
}
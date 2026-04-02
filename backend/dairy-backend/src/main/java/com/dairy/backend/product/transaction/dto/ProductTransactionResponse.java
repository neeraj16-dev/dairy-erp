package com.dairy.backend.product.transaction.dto;

import com.dairy.backend.milk.MilkType;
import com.dairy.backend.product.transaction.TransactionType;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductTransactionResponse {
    private Long id;
    private Long productId;
    private String productName;

    private TransactionType type;
    private double quantity;

    private MilkType milkType;
    private Double milkUsed;

    private String reason;
    private LocalDate date;
}

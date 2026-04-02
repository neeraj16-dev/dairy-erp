package com.dairy.backend.product.transaction.dto;
import com.dairy.backend.milk.MilkType;
import com.dairy.backend.product.transaction.TransactionType;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
public class ProductTransactionRequest {
    private Long productId;
    private TransactionType type;
    private double quantity;

    private MilkType milkType;   // only for IN
    private Double milkUsed;     // only for IN

    private String reason;
    private LocalDate date;
}

package com.dairy.backend.product.transaction;

import com.dairy.backend.product.transaction.dto.ProductTransactionResponse;

public class ProductTransactionMapper {

    public static ProductTransactionResponse toResponse(ProductTransaction t) {
        return ProductTransactionResponse.builder()
                .id(t.getId())
                .productId(t.getProduct().getId())
                .productName(t.getProduct().getName())
                .type(t.getType())
                .quantity(t.getQuantity())
                .milkType(t.getMilkType())
                .milkUsed(t.getMilkUsed())
                .reason(t.getReason())
                .date(t.getDate())
                .build();
    }
}

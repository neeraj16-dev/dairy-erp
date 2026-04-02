package com.dairy.backend.product.summary;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
public class ProductInventoryResponse {
    private Long productId;
    private String productName;
    private double quantity;
}

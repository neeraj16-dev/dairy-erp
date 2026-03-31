package com.dairy.backend.product;

import com.dairy.backend.product.dto.ProductTypeResponse;

public class ProductTypeMapper {

    public static ProductTypeResponse toResponse(ProductType p) {
        return ProductTypeResponse.builder()
                .id(p.getId())
                .name(p.getName())
                .unit(p.getUnit())
                .build();
    }
}

package com.dairy.backend.product.packaged.type.dto;

import lombok.*;

@Getter
@Setter
@Builder
public class PackagedProductTypeResponse {

    private Long id;

    private Long productId;
    private String productName;

    private String name;

    private double unitSize;

    private double price;

    private int shelfLifeDays;

    private String imageUrl;
}

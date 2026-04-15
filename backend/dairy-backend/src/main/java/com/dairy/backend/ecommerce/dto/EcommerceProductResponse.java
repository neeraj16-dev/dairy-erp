package com.dairy.backend.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class EcommerceProductResponse {

    private Long id;
    private String name;
    private double price;
    private String imageUrl;

    private int available;     // capped at 5
    private boolean inStock;

    private int shelfLifeDays;
}

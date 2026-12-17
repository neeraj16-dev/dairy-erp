package com.dairy.backend.product.packaged.inventory.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class PackagedInventorySummaryResponse {

    private Long packagedTypeId;
    private String name;
    private String productName;
    private double unitSize;
    private String unit;
    private double price;
    private int availableUnits;
    private String imageUrl;
}

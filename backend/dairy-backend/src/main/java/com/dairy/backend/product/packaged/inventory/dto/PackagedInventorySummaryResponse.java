package com.dairy.backend.product.packaged.inventory.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class PackagedInventorySummaryResponse {

    private Long packagedTypeId;
    private String name;        // Paneer 200g
    private String productName; // Paneer
    private double unitSize;    // 200
    private String unit;        // g / L (derived)
    private double price;
    private int availableUnits;
    private String imageUrl;
}

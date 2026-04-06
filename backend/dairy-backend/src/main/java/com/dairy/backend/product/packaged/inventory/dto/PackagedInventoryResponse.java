package com.dairy.backend.product.packaged.inventory.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class PackagedInventoryResponse {

    private Long id;
    private String productName;
    private String lotId;
    private int totalUnits;
    private int remainingUnits;
    private LocalDate productionDate;
    private LocalDate expiryDate;
}

package com.dairy.backend.product.packaged.inventory.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class PackagedInventoryRequest {

    private Long packagedTypeId;
    private int quantity;
    private LocalDate productionDate;
}

package com.dairy.backend.product.packaged.inventory.dto;

import com.dairy.backend.milk.MilkType;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PackagedInventoryTransactionRequest {

    private Long packagedTypeId;

    // 🔴 only needed for OUT
    private String lotId;

    private int quantity;

    private MilkType milkType;

    private String reason; // for OUT
}
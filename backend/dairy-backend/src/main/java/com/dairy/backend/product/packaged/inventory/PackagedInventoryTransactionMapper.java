package com.dairy.backend.product.packaged.inventory;

import com.dairy.backend.product.packaged.inventory.dto.PackagedInventoryTransactionResponse;

public class PackagedInventoryTransactionMapper {
    public static PackagedInventoryTransactionResponse toResponse(PackagedInventoryTransaction t) {
        return PackagedInventoryTransactionResponse.builder()
                .id(t.getId())
                .packagedTypeId(t.getPackagedType().getId())
                .packagedTypeName(t.getPackagedType().getName())
                .lotId(t.getLotId())
                .type(t.getType())
                .quantity(t.getQuantity())
                .reason(t.getReason())
                .date(t.getDate())
                .build();
    }

}

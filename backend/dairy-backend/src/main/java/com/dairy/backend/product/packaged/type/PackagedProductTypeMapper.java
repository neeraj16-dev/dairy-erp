package com.dairy.backend.product.packaged.type;

import com.dairy.backend.product.packaged.type.dto.PackagedProductTypeResponse;

public class PackagedProductTypeMapper {

    public static PackagedProductTypeResponse toResponse(PackagedProductType p) {
        return PackagedProductTypeResponse.builder()
                .id(p.getId())
                .productId(p.getProduct().getId())
                .productName(p.getProduct().getName())
                .name(p.getName())
                .unitSize(p.getUnitSize())
                .price(p.getPrice())
                .shelfLifeDays(p.getShelfLifeDays())
                .imageUrl(p.getImageUrl())
                .build();
    }
}

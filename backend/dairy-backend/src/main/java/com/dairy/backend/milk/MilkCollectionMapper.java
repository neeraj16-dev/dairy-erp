package com.dairy.backend.milk;

import com.dairy.backend.milk.dto.MilkCollectionResponse;

public class MilkCollectionMapper {

    public static MilkCollectionResponse toResponse(MilkCollection m) {
        return MilkCollectionResponse.builder()
                .id(m.getId())
                .farmerName(m.getFarmer().getName())
                .farmerCode(m.getFarmer().getFarmerCode())
                .date(m.getDate())
                .type(m.getType())
                .quantity(m.getQuantity())
                .fat(m.getFat())
                .rate(m.getRate())
                .totalAmount(m.getTotalAmount())
                .status(m.getStatus())
                .build();
    }
}
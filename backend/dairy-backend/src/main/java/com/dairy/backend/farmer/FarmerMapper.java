package com.dairy.backend.farmer;

import com.dairy.backend.farmer.dto.FarmerResponse;

public class FarmerMapper {

    public static FarmerResponse toResponse(Farmer farmer) {
        return FarmerResponse.builder()
                .id(farmer.getId())
                .farmerCode(farmer.getFarmerCode())
                .name(farmer.getName())
                .village(farmer.getVillage())
                .address(farmer.getAddress())
                .phone(farmer.getPhone())
                .joinDate(farmer.getJoinDate())
                .status(farmer.getStatus().name())
                .build();
    }
}
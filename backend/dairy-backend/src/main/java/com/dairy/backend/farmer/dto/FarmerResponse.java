package com.dairy.backend.farmer.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class FarmerResponse {

    private Long id;
    private String farmerCode;
    private String name;
    private String village;
    private String address;
    private String phone;
    private LocalDate joinDate;
    private String status;
}
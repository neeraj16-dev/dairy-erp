package com.dairy.backend.farmer.dto;

import com.dairy.backend.farmer.FarmerStatus;
import lombok.Data;

import java.time.LocalDate;

@Data
public class FarmerRequest {

    private String name;
    private String village;
    private String address;
    private String phone;
    private LocalDate joinDate;
    private FarmerStatus status;
}
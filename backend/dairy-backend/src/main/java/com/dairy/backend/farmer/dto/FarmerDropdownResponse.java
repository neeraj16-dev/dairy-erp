package com.dairy.backend.farmer.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class FarmerDropdownResponse {
    private Long id;
    private String name;
    private String farmerCode;
}
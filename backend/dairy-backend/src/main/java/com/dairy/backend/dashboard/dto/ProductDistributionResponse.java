package com.dairy.backend.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ProductDistributionResponse {
    private String productName;
    private long unitsSold;
}

package com.dairy.backend.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class StockSummaryResponse {

    private String productName;
    private int availableUnits;
    private String status;
}
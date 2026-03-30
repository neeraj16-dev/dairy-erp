package com.dairy.backend.stock.summary.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class StockSummaryResponse {
    private double cowMilk;
    private double buffaloMilk;
    private double totalMilk;
}

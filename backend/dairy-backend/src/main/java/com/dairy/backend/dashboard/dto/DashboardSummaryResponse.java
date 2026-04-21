package com.dairy.backend.dashboard.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
public class DashboardSummaryResponse {

    private double totalRevenue;
    private double milkCollected;
    private long productsSold;
    private long lowStockItems;
}

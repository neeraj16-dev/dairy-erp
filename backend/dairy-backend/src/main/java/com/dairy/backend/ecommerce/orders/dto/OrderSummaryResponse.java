package com.dairy.backend.ecommerce.orders.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class OrderSummaryResponse {

    private double totalRevenue;
    private long totalOrders;
    private long orderedCount;
    private long inTransitCount;
    private long deliveredCount;
    private long totalProductsSold;
}

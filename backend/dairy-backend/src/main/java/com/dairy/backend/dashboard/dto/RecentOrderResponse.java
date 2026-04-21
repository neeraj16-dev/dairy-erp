package com.dairy.backend.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class RecentOrderResponse {

    private Long orderId;
    private String customerName;
    private double totalAmount;
    private String status;
    private LocalDate orderDate;
}

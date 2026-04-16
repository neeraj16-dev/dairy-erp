package com.dairy.backend.ecommerce.orders.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class OrderHistoryResponse {

    private Long orderId;
    private LocalDate orderDate;
    private double totalAmount;

    private boolean delivered;   // keep
    private String status;       // 🔥 ADD
    private LocalDate deliveredDate; // 🔥 ADD

    private List<OrderItemResponse> items;
}
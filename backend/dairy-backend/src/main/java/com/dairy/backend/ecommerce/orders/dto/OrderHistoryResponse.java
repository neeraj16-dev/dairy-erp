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

    private boolean delivered;
    private String status;
    private LocalDate deliveredDate;

    // 🔥 ADD THESE
    private String customerName;
    private String phone;
    private String address;

    private List<OrderItemResponse> items;
}
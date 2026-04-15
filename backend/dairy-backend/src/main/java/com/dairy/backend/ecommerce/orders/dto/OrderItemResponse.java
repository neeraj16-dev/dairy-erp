package com.dairy.backend.ecommerce.orders.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class OrderItemResponse {

    private String productName;
    private int quantity;
    private double price;
}

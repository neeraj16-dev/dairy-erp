package com.dairy.backend.ecommerce.orders.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class OrderRequest {

    private Long customerId;

    private String phone;
    private String address;

    private List<OrderItemRequest> items;
}
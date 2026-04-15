package com.dairy.backend.ecommerce.orders.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderItemRequest {

    private Long packagedProductTypeId;
    private int quantity;
}
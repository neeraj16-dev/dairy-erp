package com.dairy.backend.ecommerce.orders.dto;

import com.dairy.backend.ecommerce.orders.OrderStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateOrderStatusRequest {

    private OrderStatus status;

    private Long deliveryBoyId;
}
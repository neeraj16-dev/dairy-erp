package com.dairy.backend.ecommerce.orders;

import com.dairy.backend.ecommerce.orders.dto.OrderHistoryResponse;
import com.dairy.backend.ecommerce.orders.dto.OrderRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService service;

    @PostMapping
    public String placeOrder(@RequestBody OrderRequest request) {
        service.placeOrder(request);
        return "Order placed successfully";
    }

    @GetMapping("/customer/{customerId}")
    public List<OrderHistoryResponse> getCustomerOrders(
            @PathVariable Long customerId,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Integer month,
            @RequestParam(required = false) OrderStatus status
    ) {
        return service.getCustomerOrders(customerId, year, month, status);
    }
}

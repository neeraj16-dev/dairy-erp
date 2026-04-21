package com.dairy.backend.ecommerce.orders;

import com.dairy.backend.ecommerce.orders.dto.OrderHistoryResponse;
import com.dairy.backend.ecommerce.orders.dto.OrderRequest;
import com.dairy.backend.ecommerce.orders.dto.OrderSummaryResponse;
import com.dairy.backend.ecommerce.orders.dto.UpdateOrderStatusRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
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

    @GetMapping("/admin")
    public Page<OrderHistoryResponse> getAllOrders(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Integer month,
            @RequestParam(required = false) OrderStatus status,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return service.getAllOrders(year, month, status, search, page, size);
    }

    @PutMapping("/admin/{orderId}/status")
    public String updateStatus(
            @PathVariable Long orderId,
            @RequestBody UpdateOrderStatusRequest request
    ) {
        service.updateStatus(orderId, request);
        return "Status updated";
    }

    @GetMapping("/admin/summary")
    public OrderSummaryResponse getSummary(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Integer month
    ) {
        return service.getSummary(year, month);
    }
}

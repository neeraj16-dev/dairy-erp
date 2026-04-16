package com.dairy.backend.ecommerce.orders;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.customer.Customer;
import com.dairy.backend.customer.CustomerRepository;
import com.dairy.backend.ecommerce.orders.dto.OrderHistoryResponse;
import com.dairy.backend.ecommerce.orders.dto.OrderItemRequest;
import com.dairy.backend.ecommerce.orders.dto.OrderItemResponse;
import com.dairy.backend.ecommerce.orders.dto.OrderRequest;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.packaged.inventory.PackagedInventory;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryRepository;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryService;
import com.dairy.backend.product.packaged.inventory.dto.PackagedInventoryTransactionRequest;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import com.dairy.backend.product.packaged.type.PackagedProductTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository itemRepository;
    private final CustomerRepository customerRepository;
    private final PackagedProductTypeRepository packagedRepository;
    private final PackagedInventoryService inventoryService;

    @Transactional
    public void placeOrder(OrderRequest request) {

        // 🔥 1. FETCH CUSTOMER
        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new BadRequestException("Customer not found"));

        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new BadRequestException("No items in order");
        }

        // 🔥 2. CREATE ORDER
        Order order = Order.builder()
                .customer(customer)
                .fullName(customer.getFirstName() + " " + customer.getLastName())
                .phone(request.getPhone())
                .address(request.getAddress())
                .orderDate(LocalDate.now())
                .delivered(false)
                .status(OrderStatus.ORDERED)
                .build();

        order = orderRepository.save(order);

        double totalAmount = 0;

        // 🔥 3. PROCESS ITEMS
        for (OrderItemRequest itemReq : request.getItems()) {

            if (itemReq.getQuantity() <= 0) {
                throw new BadRequestException("Invalid quantity");
            }

            PackagedProductType product = packagedRepository.findById(itemReq.getPackagedProductTypeId())
                    .orElseThrow(() -> new BadRequestException("Product not found"));

            // ✅ CLEAN STOCK CHECK
            int available = inventoryService.getSummaryForPublic()
                    .stream()
                    .filter(p -> p.getPackagedTypeId().equals(product.getId()))
                    .findFirst()
                    .map(p -> p.getAvailableUnits())
                    .orElse(0);

            if (itemReq.getQuantity() > available) {
                throw new BadRequestException("Not enough stock for " + product.getName());
            }

            // 🔥 FIFO STOCK DEDUCTION
            inventoryService.removeStockForSalePublic(
                    product.getId(),
                    itemReq.getQuantity()
            );

            // 🔥 SAVE ORDER ITEM
            OrderItem item = OrderItem.builder()
                    .order(order)
                    .product(product)
                    .quantity(itemReq.getQuantity())
                    .price(product.getPrice())
                    .build();

            itemRepository.save(item);

            totalAmount += itemReq.getQuantity() * product.getPrice();
        }

        // 🔥 4. SAVE TOTAL
        order.setTotalAmount(totalAmount);
        orderRepository.save(order);
    }

    public List<OrderHistoryResponse> getCustomerOrders(
            Long customerId,
            Integer year,
            Integer month,
            OrderStatus status
    ) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        List<Order> orders = orderRepository.findFilteredOrders(
                customerId,
                year,
                month,
                status
        );

        return orders.stream().map(order -> {

            List<OrderItem> items = itemRepository.findByOrderId(order.getId());

            List<OrderItemResponse> itemResponses = items.stream()
                    .map(i -> new OrderItemResponse(
                            i.getProduct().getName(),
                            i.getQuantity(),
                            i.getPrice()
                    ))
                    .toList();

            return new OrderHistoryResponse(
                    order.getId(),
                    order.getOrderDate(),
                    order.getTotalAmount(),
                    order.isDelivered(),
                    order.getStatus().name(),          // make sure this exists
                    order.getDeliveredDate(),
                    itemResponses
            );

        }).toList();
    }
}

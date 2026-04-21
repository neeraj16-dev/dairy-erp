package com.dairy.backend.ecommerce.orders;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.customer.Customer;
import com.dairy.backend.customer.CustomerRepository;
import com.dairy.backend.dashboard.dto.ProductDistributionResponse;
import com.dairy.backend.dashboard.dto.RecentOrderResponse;
import com.dairy.backend.ecommerce.orders.dto.*;
import com.dairy.backend.employee.Employee;
import com.dairy.backend.employee.EmployeeRepository;
import com.dairy.backend.employee.EmployeeRole;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.packaged.inventory.PackagedInventory;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryRepository;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryService;
import com.dairy.backend.product.packaged.inventory.dto.PackagedInventoryTransactionRequest;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import com.dairy.backend.product.packaged.type.PackagedProductTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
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
    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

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
                    order.getStatus().name(),
                    order.getDeliveredDate(),

                    // 🔥 NEW FIELDS
                    order.getFullName(),
                    order.getPhone(),
                    order.getAddress(),

                    itemResponses
            );

        }).toList();
    }

    public Page<OrderHistoryResponse> getAllOrders(
            Integer year,
            Integer month,
            OrderStatus status,
            String search,
            int page,
            int size
    ) {

        Pageable pageable = PageRequest.of(page, size);

        Page<Order> ordersPage = orderRepository.findAllFiltered(
                year,
                month,
                status,
                search == null ? "" : search,
                pageable
        );

        return ordersPage.map(order -> {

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
                    order.getStatus().name(),
                    order.getDeliveredDate(),
                    order.getFullName(),
                    order.getPhone(),
                    order.getAddress(),
                    itemResponses
            );
        });
    }

    @Transactional
    public void updateStatus(Long orderId, UpdateOrderStatusRequest request) {

        User user = getCurrentUser();

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new BadRequestException("Order not found"));

        OrderStatus currentStatus = order.getStatus();
        OrderStatus newStatus = request.getStatus();

        // ❌ Cannot change delivered
        if (currentStatus == OrderStatus.DELIVERED) {
            throw new BadRequestException("Order already delivered");
        }

        // ❌ Prevent going backwards
        if (currentStatus == OrderStatus.IN_TRANSIT && newStatus == OrderStatus.ORDERED) {
            throw new BadRequestException("Cannot move back to ORDERED");
        }

        // =====================================================
        // 🔥 IN_TRANSIT LOGIC (ASSIGN DELIVERY BOY)
        // =====================================================
        if (newStatus == OrderStatus.IN_TRANSIT) {

            if (currentStatus != OrderStatus.ORDERED) {
                throw new BadRequestException("Only ORDERED can go to IN_TRANSIT");
            }

            if (request.getDeliveryBoyId() == null) {
                throw new BadRequestException("Delivery boy must be assigned");
            }

            Employee deliveryBoy = employeeRepository.findById(request.getDeliveryBoyId())
                    .orElseThrow(() -> new BadRequestException("Delivery boy not found"));

            // 🔒 optional safety (recommended)
            if (deliveryBoy.getRole() != EmployeeRole.DELIVERY) {
                throw new BadRequestException("Employee is not a delivery boy");
            }

            // 🔥 assign delivery boy
            order.setDeliveryBoy(deliveryBoy);

            // 🔥 STOCK DEDUCTION HERE
            List<OrderItem> items = itemRepository.findByOrderId(orderId);

            for (OrderItem item : items) {
                inventoryService.removeStockForSalePublic(
                        item.getProduct().getId(),
                        item.getQuantity()
                );
            }
        }

        // =====================================================
        // 🔥 DELIVERED LOGIC
        // =====================================================
        if (newStatus == OrderStatus.DELIVERED) {

            if (currentStatus != OrderStatus.IN_TRANSIT) {
                throw new BadRequestException("Order must be IN_TRANSIT first");
            }

            order.setDelivered(true);
            order.setDeliveredDate(LocalDate.now());
        }

        order.setStatus(newStatus);

        orderRepository.save(order);
    }

    public OrderSummaryResponse getSummary(Integer year, Integer month) {

        List<Object[]> result = orderRepository.getOrderSummary(year, month);

        Object[] data = (result == null || result.isEmpty())
                ? new Object[5]
                : result.get(0);

        double revenue = data[0] == null ? 0 : ((Number) data[0]).doubleValue();
        long total = data[1] == null ? 0 : ((Number) data[1]).longValue();
        long ordered = data[2] == null ? 0 : ((Number) data[2]).longValue();
        long inTransit = data[3] == null ? 0 : ((Number) data[3]).longValue();
        long delivered = data[4] == null ? 0 : ((Number) data[4]).longValue();

        long productsSold = itemRepository.getTotalProductsSold(year, month);

        return new OrderSummaryResponse(
                revenue,
                total,
                ordered,
                inTransit,
                delivered,
                productsSold
        );
    }

    public double getTotalRevenue(Integer year, Integer month) {
        return orderRepository.getTotalRevenue(year, month);
    }

    public long getProductsSold(Integer year, Integer month) {
        return itemRepository.getProductsSold(year, month);
    }

    public List<ProductDistributionResponse> getProductDistribution() {

        int year = LocalDate.now().getYear();
        int month = LocalDate.now().getMonthValue();

        List<Object[]> data = itemRepository.getProductDistribution(year, month);

        return data.stream()
                .map(row -> new ProductDistributionResponse(
                        (String) row[0],
                        row[1] == null ? 0 : ((Number) row[1]).longValue()
                ))
                .toList();
    }

    public List<RecentOrderResponse> getRecentOrders() {

        List<Order> orders = orderRepository.findTop5ByOrderByOrderDateDesc();

        return orders.stream()
                .map(o -> new RecentOrderResponse(
                        o.getId(),
                        o.getFullName(),
                        o.getTotalAmount(),
                        o.getStatus().name(),
                        o.getOrderDate()
                ))
                .toList();
    }
}

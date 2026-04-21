package com.dairy.backend.dashboard;

import com.dairy.backend.dashboard.dto.*;
import com.dairy.backend.ecommerce.orders.OrderService;
import com.dairy.backend.milk.MilkCollectionService;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final MilkCollectionService milkCollectionService;
    private final OrderService orderService;
    private final PackagedInventoryService packagedInventoryService;

    @GetMapping("/summary")
    public DashboardSummaryResponse getSummary(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Integer month
    ) {
        return dashboardService.getSummary(year, month);
    }

    @GetMapping("/milk-trends")
    public List<MilkTrendResponse> getMilkTrends() {
        return milkCollectionService.getMilkTrends();
    }

    @GetMapping("/product-distribution")
    public List<ProductDistributionResponse> getProductDistribution() {
        return orderService.getProductDistribution();
    }

    @GetMapping("/recent-orders")
    public List<RecentOrderResponse> getRecentOrders() {
        return orderService.getRecentOrders();
    }

    @GetMapping("/stock-summary")
    public List<StockSummaryResponse> getStockSummary() {
        return packagedInventoryService.getDashboardStockSummary();
    }
}

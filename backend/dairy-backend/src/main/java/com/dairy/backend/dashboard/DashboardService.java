package com.dairy.backend.dashboard;

import com.dairy.backend.dashboard.dto.DashboardSummaryResponse;
import com.dairy.backend.ecommerce.orders.OrderService;
import com.dairy.backend.milk.MilkCollectionService;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final OrderService orderService;
    private final MilkCollectionService milkCollectionService; // ✅ FIXED
    private final PackagedInventoryService inventoryService;

    public DashboardSummaryResponse getSummary(Integer year, Integer month) {

        double revenue = orderService.getTotalRevenue(year, month);
        double milk = milkCollectionService.getMilkCollected(year, month); // ✅ correct
        long products = orderService.getProductsSold(year, month);
        long lowStock = inventoryService.getLowStockItems();

        return new DashboardSummaryResponse(
                revenue,
                milk,
                products,
                lowStock
        );
    }
}
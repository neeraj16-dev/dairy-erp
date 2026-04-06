package com.dairy.backend.product.packaged.inventory;

import com.dairy.backend.product.packaged.inventory.dto.PackagedInventorySummaryResponse;
import com.dairy.backend.product.packaged.inventory.dto.PackagedInventoryTransactionRequest;
import com.dairy.backend.product.packaged.inventory.dto.PackagedInventoryTransactionResponse;
import com.dairy.backend.product.transaction.TransactionType;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packaged/inventory")
@RequiredArgsConstructor
public class PackagedInventoryController {

    private final PackagedInventoryService service;

    @PostMapping("/add")
    public String addStock(@RequestBody PackagedInventoryTransactionRequest request) {
        service.addStock(request);
        return "Stock added successfully";
    }

    // 🔴 REMOVE STOCK
    @PostMapping("/remove")
    public String removeStock(@RequestBody PackagedInventoryTransactionRequest request) {
        service.removeStock(request);
        return "Stock removed successfully";
    }

    @GetMapping("/summary")
    public List<PackagedInventorySummaryResponse> getSummary() {
        return service.getSummary();
    }

    @GetMapping("/transactions")
    public Page<PackagedInventoryTransactionResponse> getTransactions(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam int year,
            @RequestParam int month,
            @RequestParam(required = false) TransactionType type,
            @RequestParam(required = false) Long packagedTypeId,
            @RequestParam(required = false) String search
    ) {
        return service.getTransactions(page, size, year, month, type, packagedTypeId, search);
    }
}

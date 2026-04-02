package com.dairy.backend.product.transaction;

import com.dairy.backend.product.summary.ProductInventoryResponse;
import com.dairy.backend.product.transaction.dto.ProductTransactionRequest;
import com.dairy.backend.product.transaction.dto.ProductTransactionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/product-transactions")
@RequiredArgsConstructor
public class ProductTransactionController {

    private final ProductTransactionService service;

    @PostMapping
    public ProductTransactionResponse add(@RequestBody ProductTransactionRequest request) {
        return service.add(request);
    }

    @GetMapping("/summary")
    public List<ProductInventoryResponse> getSummary() {
        return service.getInventorySummary();
    }

    @PutMapping("/{id}")
    public ProductTransactionResponse update(
            @PathVariable Long id,
            @RequestBody ProductTransactionRequest request
    ) {
        return service.update(id, request);
    }

    @GetMapping
    public Page<ProductTransactionResponse> getTransactions(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam int year,
            @RequestParam int month,
            @RequestParam(required = false) TransactionType type,
            @RequestParam(required = false) String search
    ) {
        return service.getTransactions(page, size, year, month, type, search);
    }
}

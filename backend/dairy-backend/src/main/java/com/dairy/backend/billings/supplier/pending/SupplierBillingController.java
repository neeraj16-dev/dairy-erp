package com.dairy.backend.billings.supplier;

import com.dairy.backend.billings.supplier.dto.SupplierBillingResponse;
import com.dairy.backend.billings.supplier.SupplierBillingService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/billings/supplier")
@RequiredArgsConstructor
public class SupplierBillingController {

    private final SupplierBillingService service;

    @GetMapping("/pending")
    public Page<SupplierBillingResponse> getPendingEntries(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam int year,
            @RequestParam int month,
            @RequestParam(required = false) Long farmerId,
            @RequestParam(required = false) String search
    ) {
        return service.getPendingEntries(page, size, year, month, farmerId, search);
    }
}
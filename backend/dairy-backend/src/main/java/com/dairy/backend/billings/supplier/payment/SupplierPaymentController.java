package com.dairy.backend.billings.supplier.payment;

import com.dairy.backend.billings.supplier.payment.dto.SupplierInvoiceResponse;
import com.dairy.backend.billings.supplier.payment.dto.SupplierPaymentHistoryResponse;
import com.dairy.backend.billings.supplier.payment.dto.SupplierPaymentRequest;
import com.dairy.backend.billings.supplier.payment.dto.SupplierPaymentResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/billings/supplier")
@RequiredArgsConstructor
public class SupplierPaymentController {

    private final SupplierPaymentService paymentService;

    @PostMapping("/pay")
    public SupplierPaymentResponse pay(@RequestBody SupplierPaymentRequest request) {
        return paymentService.makePayment(request);
    }

    @GetMapping("/history")
    public Page<SupplierPaymentHistoryResponse> history(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Integer month,
            @RequestParam(required = false) Long farmerId,
            @RequestParam(required = false) String paymentMethod
    ) {
        return paymentService.getPaymentHistory(
                page, size, year, month, farmerId, paymentMethod
        );
    }

    @GetMapping("/invoice/{id}")
    public SupplierInvoiceResponse getInvoice(@PathVariable Long id) {
        return paymentService.getInvoice(id);
    }
}


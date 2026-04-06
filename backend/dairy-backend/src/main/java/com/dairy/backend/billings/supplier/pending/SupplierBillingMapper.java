package com.dairy.backend.billings.supplier.pending;

import com.dairy.backend.milk.MilkCollection;
import com.dairy.backend.billings.supplier.pending.dto.SupplierBillingResponse;

public class SupplierBillingMapper {

    public static SupplierBillingResponse toResponse(MilkCollection m) {
        return SupplierBillingResponse.builder()
                .id(m.getId())
                .date(m.getDate())
                .farmerName(m.getFarmer().getName())
                .farmerCode(m.getFarmer().getFarmerCode())
                .type(m.getType().name())
                .quantity(m.getQuantity())
                .fat(m.getFat())
                .rate(m.getRate())
                .totalAmount(m.getTotalAmount())
                .status(m.getStatus().name())
                .build();
    }
}
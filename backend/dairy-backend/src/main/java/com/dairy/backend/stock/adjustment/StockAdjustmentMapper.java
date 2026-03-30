package com.dairy.backend.stock.adjustment;

import com.dairy.backend.stock.adjustment.dto.StockAdjustmentResponse;

public class StockAdjustmentMapper {

    public static StockAdjustmentResponse toResponse(StockAdjustment s) {
        return StockAdjustmentResponse.builder()
                .id(s.getId())
                .date(s.getDate())
                .type(s.getType())
                .quantity(s.getQuantity())
                .reason(s.getReason())
                .build();
    }
}
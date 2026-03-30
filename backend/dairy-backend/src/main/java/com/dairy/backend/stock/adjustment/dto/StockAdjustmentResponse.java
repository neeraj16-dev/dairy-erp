package com.dairy.backend.stock.adjustment.dto;

import com.dairy.backend.milk.MilkType;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class StockAdjustmentResponse {
    private Long id;
    private LocalDate date;
    private MilkType type;
    private double quantity;
    private String reason;
}

package com.dairy.backend.stock.adjustment.dto;

import com.dairy.backend.milk.MilkType;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
public class StockAdjustmentRequest {
    private LocalDate date;
    private MilkType type;
    private double quantity;
    private String reason;
}
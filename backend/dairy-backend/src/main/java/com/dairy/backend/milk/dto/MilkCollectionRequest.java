package com.dairy.backend.milk.dto;

import com.dairy.backend.milk.MilkType;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MilkCollectionRequest {

    private Long farmerId;
    private LocalDate date;
    private MilkType type;
    private double quantity;
    private double fat;
}
package com.dairy.backend.milk.dto;

import com.dairy.backend.milk.MilkType;
import com.dairy.backend.milk.PaymentStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class MilkCollectionResponse {

    private Long id;
    private String farmerName;
    private String farmerCode;

    private LocalDate date;
    private MilkType type;

    private double quantity;
    private double fat;
    private double rate;
    private double totalAmount;

    private PaymentStatus status;
}
package com.dairy.backend.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class MilkTrendResponse {
    private String month;
    private double quantity;
}
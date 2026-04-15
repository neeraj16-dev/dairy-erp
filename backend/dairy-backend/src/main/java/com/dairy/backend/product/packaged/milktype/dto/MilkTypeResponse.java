package com.dairy.backend.product.packaged.milktype.dto;

import com.dairy.backend.milk.MilkType;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MilkTypeResponse {
    private MilkType type;
    private String unit; // always "L"
}
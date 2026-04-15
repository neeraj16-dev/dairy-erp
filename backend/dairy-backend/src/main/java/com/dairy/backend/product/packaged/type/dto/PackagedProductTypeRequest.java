package com.dairy.backend.product.packaged.type.dto;

import com.dairy.backend.milk.MilkType;
import lombok.*;

@Getter
@Setter
public class PackagedProductTypeRequest {

    private Long productId;
    private String name;
    private double unitSize;
    private double price;
    private String imageUrl;
    private int shelfLifeDays;
    private MilkType milkType;
}
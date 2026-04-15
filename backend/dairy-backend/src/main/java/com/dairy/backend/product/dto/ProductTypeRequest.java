package com.dairy.backend.product.dto;
import com.dairy.backend.product.StockSource;
import lombok.*;

@Getter
@Setter
public class ProductTypeRequest {
    private String name;
    private String unit;
    private StockSource stockSource;
}

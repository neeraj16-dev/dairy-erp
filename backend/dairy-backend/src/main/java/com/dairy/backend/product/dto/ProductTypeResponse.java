package com.dairy.backend.product.dto;
import lombok.*;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductTypeResponse {
    private Long id;
    private String name;
    private String unit;
}

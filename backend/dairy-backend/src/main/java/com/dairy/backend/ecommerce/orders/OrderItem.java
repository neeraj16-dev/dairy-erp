package com.dairy.backend.ecommerce.orders;

import com.dairy.backend.product.packaged.type.PackagedProductType;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Order order;

    @ManyToOne
    private PackagedProductType product;

    private int quantity;

    private double price; // per unit
}

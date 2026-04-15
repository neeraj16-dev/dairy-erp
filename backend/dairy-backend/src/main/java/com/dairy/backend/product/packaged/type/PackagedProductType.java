package com.dairy.backend.product.packaged.type;

import com.dairy.backend.auth.User;
import com.dairy.backend.milk.MilkType;
import com.dairy.backend.product.ProductType;
import com.dairy.backend.product.StockSource;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PackagedProductType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔗 Bulk product (Paneer, Ghee)
    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private ProductType product;

    @Column(nullable = false)
    private String name;

    // grams or litres
    @Column(nullable = false)
    private double unitSize;

    @Column(nullable = false)
    private double price;

    @Column
    private String imageUrl;

    @Column(nullable = false)
    private int shelfLifeDays;

    @Enumerated(EnumType.STRING)
    private StockSource stockSource;

    @Enumerated(EnumType.STRING)
    private MilkType milkType;

    @ManyToOne
    private User user;
}
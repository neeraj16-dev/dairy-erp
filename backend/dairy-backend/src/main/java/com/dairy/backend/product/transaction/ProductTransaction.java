package com.dairy.backend.product.transaction;

import com.dairy.backend.auth.User;
import com.dairy.backend.milk.MilkType;
import com.dairy.backend.product.ProductType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private ProductType product;

    @Enumerated(EnumType.STRING)
    private TransactionType type; // IN / OUT

    private double quantity;

    // 🔥 YOUR DESIGN (milk tracking here)
    @Enumerated(EnumType.STRING)
    private MilkType milkType;

    private Double milkUsed;

    private String reason;

    private LocalDate date;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
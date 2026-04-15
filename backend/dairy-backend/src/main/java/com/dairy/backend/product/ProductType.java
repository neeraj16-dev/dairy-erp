package com.dairy.backend.product;

import com.dairy.backend.auth.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name; // Milk 1L, Paneer, Ghee

    @Column(nullable = false)
    private String unit; // L, g, packet

    @Enumerated(EnumType.STRING)
    private StockSource stockSource;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
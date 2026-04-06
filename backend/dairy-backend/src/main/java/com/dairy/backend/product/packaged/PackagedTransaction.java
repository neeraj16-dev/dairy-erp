package com.dairy.backend.product.packaged;

import com.dairy.backend.auth.User;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import com.dairy.backend.product.transaction.TransactionType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PackagedTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private PackagedProductType packagedProduct;

    @Enumerated(EnumType.STRING)
    private TransactionType type; // IN / OUT

    private int quantity;

    private String reason; // Packaging / Sale / Damage

    private LocalDate date;

    @ManyToOne
    private User user;
}

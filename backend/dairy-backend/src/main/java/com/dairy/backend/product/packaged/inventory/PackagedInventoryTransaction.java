package com.dairy.backend.product.packaged.inventory;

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
public class PackagedInventoryTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private PackagedProductType packagedType;

    private String lotId;

    @Enumerated(EnumType.STRING)
    private TransactionType type; // IN / OUT

    private int quantity;

    private String reason; // PRODUCTION / SALE / DAMAGE

    private LocalDate date;

    @ManyToOne
    private User user;
}
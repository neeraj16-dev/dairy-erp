package com.dairy.backend.product.packaged.inventory;

import com.dairy.backend.auth.User;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PackagedInventory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "packaged_type_id", nullable = false)
    private PackagedProductType packagedType;

    @Column(nullable = false, unique = true)
    private String lotId;

    @Column(nullable = false)
    private int totalUnits;

    @Column(nullable = false)
    private int remainingUnits;

    @Column(nullable = false)
    private LocalDate productionDate;

    @Column(nullable = false)
    private LocalDate expiryDate;

    @ManyToOne
    private User user;
}

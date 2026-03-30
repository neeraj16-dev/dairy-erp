package com.dairy.backend.stock.adjustment;

import com.dairy.backend.auth.User;
import com.dairy.backend.milk.MilkType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StockAdjustment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate date;

    @Enumerated(EnumType.STRING)
    private MilkType type; // COW / BUFFALO

    private double quantity;

    private String reason;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
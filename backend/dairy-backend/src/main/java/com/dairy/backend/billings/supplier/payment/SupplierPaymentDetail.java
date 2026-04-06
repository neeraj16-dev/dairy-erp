package com.dairy.backend.billings.supplier.payment;

import com.dairy.backend.milk.MilkCollection;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SupplierPaymentDetail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private SupplierPayment payment;

    @ManyToOne
    private MilkCollection milkCollection;

    private double amount;
}

package com.dairy.backend.billings.supplier.payment;

import com.dairy.backend.auth.User;
import com.dairy.backend.farmer.Farmer;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SupplierPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Farmer farmer;

    private double totalAmount;

    private LocalDate paymentDate;

    private String paymentMethod; // CASH / UPI / BANK

    private String referenceId;

    private String upiId;
    private String bankAccountNumber;
    private String ifscCode;

    @ManyToOne
    private User user;
}

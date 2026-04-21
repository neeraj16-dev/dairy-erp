package com.dairy.backend.ecommerce.orders;

import com.dairy.backend.auth.User;
import com.dairy.backend.customer.Customer;
import com.dairy.backend.employee.Employee;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name="orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔥 Customer (NOT User)
    @ManyToOne
    private Customer customer;

    private String fullName;
    private String phone;
    private String address;

    private double totalAmount;

    private LocalDate orderDate;

    private LocalDate deliveredDate;

    private boolean delivered;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    @ManyToOne
    private Employee deliveryBoy;   // 🔥 ADD THIS
}

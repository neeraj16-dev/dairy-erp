package com.dairy.backend.farmer;
import jakarta.persistence.*;
import com.dairy.backend.auth.User;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Farmer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String farmerCode;

    @Column(nullable = false)
    private String name;

    private String village;
    private String address;

    @Column(nullable = false)
    private String phone;

    private LocalDate joinDate;

    @Enumerated(EnumType.STRING)
    private FarmerStatus status;

    // 🔥 Link to logged-in user (IMPORTANT)
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
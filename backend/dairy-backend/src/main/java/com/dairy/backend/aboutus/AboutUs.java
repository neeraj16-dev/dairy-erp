package com.dairy.backend.aboutus;

import com.dairy.backend.auth.User;
import lombok.*;
import jakarta.persistence.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "about_us")
public class AboutUs {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String initials;
    private String phone;
    private String email;

    @ManyToOne
    private User user;
}

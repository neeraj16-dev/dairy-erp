package com.dairy.backend.aboutus.dto;

import lombok.Data;

@Data
public class AboutUsRequest {
    private String name;
    private String initials;
    private String phone;
    private String email;
}
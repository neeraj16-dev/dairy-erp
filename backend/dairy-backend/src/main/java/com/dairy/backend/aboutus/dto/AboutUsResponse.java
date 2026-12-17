package com.dairy.backend.aboutus.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AboutUsResponse {
    private Long id;
    private String name;
    private String initials;
    private String phone;
    private String email;
}
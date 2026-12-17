package com.dairy.backend.aboutus;

import com.dairy.backend.aboutus.dto.AboutUsResponse;

public class AboutUsMapper {

    public static AboutUsResponse toResponse(AboutUs entity) {
        return AboutUsResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .initials(entity.getInitials())
                .phone(entity.getPhone())
                .email(entity.getEmail())
                .build();
    }
}

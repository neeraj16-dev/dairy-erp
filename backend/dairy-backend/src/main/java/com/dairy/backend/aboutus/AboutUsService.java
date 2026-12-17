package com.dairy.backend.aboutus;

import com.dairy.backend.aboutus.dto.AboutUsRequest;
import com.dairy.backend.aboutus.dto.AboutUsResponse;
import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.exception.BadRequestException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.dairy.backend.aboutus.AboutUsRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AboutUsService {

    private final AboutUsRepository aboutUsRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    public List<AboutUsResponse> getAll() {
        return aboutUsRepository.findAll()
                .stream()
                .map(AboutUsMapper::toResponse)
                .toList();
    }

    public AboutUsResponse getById(Long id) {
        User user = getCurrentUser();

        AboutUs entity = aboutUsRepository.findById(id)
                .orElseThrow(() -> new BadRequestException("Data not found"));

        if (!entity.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        return AboutUsMapper.toResponse(entity);
    }

    public AboutUsResponse update(Long id, AboutUsRequest request) {
        User user = getCurrentUser();

        AboutUs entity = aboutUsRepository.findById(id)
                .orElseThrow(() -> new BadRequestException("Data not found"));

        if (!entity.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        if (request.getName() != null) {
            entity.setName(request.getName());
        }

        if (request.getInitials() != null) {
            entity.setInitials(request.getInitials());
        }

        if (request.getPhone() != null) {
            entity.setPhone(request.getPhone());
        }

        if (request.getEmail() != null) {
            entity.setEmail(request.getEmail());
        }

        aboutUsRepository.save(entity);

        return AboutUsMapper.toResponse(entity);
    }
}
package com.dairy.backend.aboutus;

import com.dairy.backend.aboutus.dto.AboutUsRequest;
import com.dairy.backend.aboutus.dto.AboutUsResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/about-us")
@RequiredArgsConstructor
public class AboutUsController {

    private final AboutUsService service;

    @GetMapping
    public List<AboutUsResponse> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public AboutUsResponse getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public AboutUsResponse update(
            @PathVariable Long id,
            @RequestBody AboutUsRequest request
    ) {
        return service.update(id, request);
    }
}

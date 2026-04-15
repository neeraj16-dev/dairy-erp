package com.dairy.backend.ecommerce;

import com.dairy.backend.ecommerce.dto.EcommerceProductResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/ecommerce")
@RequiredArgsConstructor
public class EcommerceController {

    private final EcommerceService service;

    @GetMapping("/products")
    public List<EcommerceProductResponse> getProducts() {
        return service.getProducts();
    }
}

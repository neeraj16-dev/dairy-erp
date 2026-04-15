package com.dairy.backend.product;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.product.dto.ProductTypeRequest;
import com.dairy.backend.product.dto.ProductTypeResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductTypeService {

    private final ProductTypeRepository repository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username).orElseThrow();
    }

    // 🔥 ADD PRODUCT TYPE
    public ProductTypeResponse add(ProductTypeRequest request) {
        User user = getCurrentUser();

        // 🔒 Prevent duplicate names per user
        repository.findByNameAndUserId(request.getName(), user.getId())
                .ifPresent(p -> {
                    throw new RuntimeException("Product already exists");
                });

        ProductType product = ProductType.builder()
                .name(request.getName())
                .unit(request.getUnit())
                .stockSource(request.getStockSource()) // NEW
                .user(user)
                .build();

        return ProductTypeMapper.toResponse(repository.save(product));
    }

    // 🔥 GET ALL
    public List<ProductTypeResponse> getAll() {
        User user = getCurrentUser();

        return repository.findByUserId(user.getId())
                .stream()
                .map(ProductTypeMapper::toResponse)
                .toList();
    }

    // 🔥 UPDATE
    public ProductTypeResponse update(Long id, ProductTypeRequest request) {
        User user = getCurrentUser();

        ProductType existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Not found"));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        existing.setName(request.getName());
        existing.setUnit(request.getUnit());
        existing.setStockSource(request.getStockSource());

        return ProductTypeMapper.toResponse(repository.save(existing));
    }

    // 🔥 DELETE
    public void delete(Long id) {
        User user = getCurrentUser();

        ProductType product = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Not found"));

        if (!product.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        repository.delete(product);
    }
}
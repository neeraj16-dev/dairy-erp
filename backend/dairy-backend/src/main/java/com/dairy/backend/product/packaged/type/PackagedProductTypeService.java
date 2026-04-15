package com.dairy.backend.product.packaged.type;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.ProductType;
import com.dairy.backend.product.ProductTypeRepository;
import com.dairy.backend.product.StockSource;
import com.dairy.backend.product.packaged.type.dto.PackagedProductTypeRequest;
import com.dairy.backend.product.packaged.type.dto.PackagedProductTypeResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PackagedProductTypeService {

    private final PackagedProductTypeRepository repository;
    private final ProductTypeRepository productRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    // 🔥 ADD
    public PackagedProductTypeResponse add(PackagedProductTypeRequest request) {

        User user = getCurrentUser();

        ProductType product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new BadRequestException("Product not found"));

        if (!product.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        if (request.getUnitSize() <= 0 || request.getPrice() <= 0 || request.getShelfLifeDays() <= 0) {
            throw new BadRequestException("Invalid values");
        }

        // =====================================================
        // 🔥 DETERMINE STOCK SOURCE
        // =====================================================
        StockSource source = product.getStockSource();

        // =====================================================
        // 🔥 DUPLICATE CHECK (FIXED)
        // =====================================================
        if (source == StockSource.MILK) {

            if (request.getMilkType() == null) {
                throw new BadRequestException("Milk type is required for milk products");
            }

            repository.findByUserIdAndProductIdAndUnitSizeAndMilkType(
                    user.getId(),
                    product.getId(),
                    request.getUnitSize(),
                    request.getMilkType()
            ).ifPresent(p -> {
                throw new BadRequestException("Packaged type already exists");
            });

        } else {

            repository.findByUserIdAndProductIdAndUnitSize(
                    user.getId(),
                    product.getId(),
                    request.getUnitSize()
            ).ifPresent(p -> {
                throw new BadRequestException("Packaged type already exists");
            });
        }

        // =====================================================
        // 🔥 CREATE ENTITY
        // =====================================================
        PackagedProductType entity = PackagedProductType.builder()
                .product(product)
                .name(request.getName())
                .unitSize(request.getUnitSize())
                .price(request.getPrice())
                .shelfLifeDays(request.getShelfLifeDays())
                .imageUrl(request.getImageUrl())
                .stockSource(source) // 🔥 IMPORTANT
                .milkType(source == StockSource.MILK ? request.getMilkType() : null) // 🔥 IMPORTANT
                .user(user)
                .build();

        return PackagedProductTypeMapper.toResponse(repository.save(entity));
    }

    // 🔥 UPDATE
    public PackagedProductTypeResponse update(Long id, PackagedProductTypeRequest request) {

        User user = getCurrentUser();

        PackagedProductType existing = repository.findById(id)
                .orElseThrow(() -> new BadRequestException("Packaged type not found"));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        if (request.getUnitSize() <= 0 || request.getPrice() <= 0 || request.getShelfLifeDays() <= 0) {
            throw new BadRequestException("Invalid values");
        }

        existing.setName(request.getName());
        existing.setUnitSize(request.getUnitSize());
        existing.setPrice(request.getPrice());
        existing.setImageUrl(request.getImageUrl());
        existing.setShelfLifeDays(request.getShelfLifeDays());

        if (existing.getStockSource() == StockSource.MILK) {
            existing.setMilkType(request.getMilkType());
        }

        return PackagedProductTypeMapper.toResponse(repository.save(existing));
    }

    // 🔥 GET ALL
    public List<PackagedProductTypeResponse> getAll() {

        User user = getCurrentUser();

        return repository.findByUserId(user.getId())
                .stream()
                .map(PackagedProductTypeMapper::toResponse)
                .toList();
    }

    // 🔥 DELETE
    public void delete(Long id) {

        User user = getCurrentUser();

        PackagedProductType existing = repository.findById(id)
                .orElseThrow(() -> new BadRequestException("Packaged type not found"));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        repository.delete(existing);
    }
}

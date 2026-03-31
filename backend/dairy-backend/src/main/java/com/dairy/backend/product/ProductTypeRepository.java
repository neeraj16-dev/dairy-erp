package com.dairy.backend.product;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProductTypeRepository extends JpaRepository<ProductType, Long> {

    List<ProductType> findByUserId(Long userId);

    Optional<ProductType> findByNameAndUserId(String name, Long userId);
}
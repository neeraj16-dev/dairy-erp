package com.dairy.backend.ecommerce;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.ecommerce.dto.EcommerceProductResponse;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryRepository;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryService;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import com.dairy.backend.product.packaged.type.PackagedProductTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class EcommerceService {

    private final PackagedInventoryRepository inventoryRepository;
    private final PackagedProductTypeRepository packagedTypeRepository;
    private final UserRepository userRepository;
    private final PackagedInventoryService inventoryService;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    public List<EcommerceProductResponse> getProducts() {

        Long userId = 2L; // 🔥 TEMP: your dairy owner

        List<Object[]> raw = inventoryRepository.getSummary(userId);

        Map<Long, Integer> stockMap = new HashMap<>();

        for (Object[] row : raw) {
            Long typeId = (Long) row[0];
            Number sum = (Number) row[1];
            stockMap.put(typeId, sum != null ? sum.intValue() : 0);
        }

        List<PackagedProductType> types =
                packagedTypeRepository.findByUserId(userId);

        return types.stream().map(type -> {

            int actualStock = stockMap.getOrDefault(type.getId(), 0);

            return new EcommerceProductResponse(
                    type.getId(),
                    type.getName(),
                    type.getPrice(),
                    type.getImageUrl(),
                    actualStock,
                    actualStock > 0,
                    type.getShelfLifeDays()
            );

        }).toList();
    }
}

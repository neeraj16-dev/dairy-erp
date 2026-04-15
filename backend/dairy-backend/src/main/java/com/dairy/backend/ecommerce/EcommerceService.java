package com.dairy.backend.ecommerce;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.ecommerce.dto.EcommerceProductResponse;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.packaged.inventory.PackagedInventoryRepository;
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

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    public List<EcommerceProductResponse> getProducts() {

        User user = getCurrentUser();

        // 🔥 get stock summary
        List<Object[]> raw = inventoryRepository.getSummary(user.getId());

        Map<Long, Integer> stockMap = new HashMap<>();

        for (Object[] row : raw) {
            Long typeId = (Long) row[0];
            Number sum = (Number) row[1]; // important fix
            stockMap.put(typeId, sum != null ? sum.intValue() : 0);
        }

        // 🔥 get all types (even 0 stock)
        List<PackagedProductType> types =
                packagedTypeRepository.findByUserId(user.getId());

        return types.stream().map(type -> {

            int actualStock = stockMap.getOrDefault(type.getId(), 0);

            boolean inStock = actualStock > 0;

            // 🔥 cap display stock to 5
            int displayStock = Math.min(actualStock, 5);

            return new EcommerceProductResponse(
                    type.getId(),
                    type.getName(),
                    type.getPrice(),
                    type.getImageUrl(),
                    displayStock,
                    inStock,
                    type.getShelfLifeDays()
            );

        }).toList();
    }
}

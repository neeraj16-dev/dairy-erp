package com.dairy.backend.product.packaged;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.product.packaged.dto.PackagedTransactionRequest;
import com.dairy.backend.product.packaged.dto.PackagedTransactionResponse;
import com.dairy.backend.product.packaged.type.PackagedProductType;
import com.dairy.backend.product.packaged.type.PackagedProductTypeRepository;
import com.dairy.backend.product.transaction.TransactionType;
import lombok.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PackagedTransactionService {

    private final PackagedTransactionRepository repository;
    private final PackagedProductTypeRepository packagedRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    public PackagedTransactionResponse add(PackagedTransactionRequest request) {

        User user = getCurrentUser();

        PackagedProductType packaged = packagedRepository.findById(request.getPackagedProductId())
                .orElseThrow(() -> new BadRequestException("Packaged product not found"));

        if (!packaged.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not allowed");
        }

        // 🔥 HANDLE OUT (sales)
        if (request.getType() == TransactionType.OUT) {

            if (request.getReason() == null || request.getReason().isBlank()) {
                throw new BadRequestException("Reason required");
            }

            double stock = repository.getPackagedStock(user.getId(), packaged.getId());

            if (request.getQuantity() > stock) {
                throw new BadRequestException("Not enough packaged stock");
            }
        }

        PackagedTransaction t = PackagedTransaction.builder()
                .packagedProduct(packaged)
                .type(request.getType())
                .quantity(request.getQuantity())
                .reason(request.getReason())
                .date(request.getDate())
                .user(user)
                .build();

        return PackagedTransactionResponse.builder()
                .id(t.getId())
                .packagedName(packaged.getName())
                .type(t.getType())
                .quantity(t.getQuantity())
                .reason(t.getReason())
                .date(t.getDate())
                .build();
    }
}

package com.dairy.backend.billings.supplier;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.farmer.Farmer;
import com.dairy.backend.farmer.FarmerRepository;
import com.dairy.backend.milk.MilkCollection;
import com.dairy.backend.billings.supplier.dto.SupplierBillingResponse;
import com.dairy.backend.milk.PaymentStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class SupplierBillingService {

    private final SupplierBillingRepository repository;
    private final FarmerRepository farmerRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    // 🔥 GET PENDING PAYMENTS (UNPAID MILK ENTRIES)
    public Page<SupplierBillingResponse> getPendingEntries(
            int page,
            int size,
            int year,
            int month,
            Long farmerId,
            String search
    ) {

        User user = getCurrentUser();

        Pageable pageable = PageRequest.of(page, size, Sort.by("date").descending());

        // ✅ Convert to date range
        LocalDate startDate = LocalDate.of(year, month, 1);
        LocalDate endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());

        if (farmerId != null) {
            Farmer farmer = farmerRepository.findById(farmerId)
                    .orElseThrow(() -> new BadRequestException("Farmer not found"));

            if (!farmer.getUser().getId().equals(user.getId())) {
                throw new BadRequestException("Not allowed");
            }
        }

        return repository.searchPendingEntries(
                user.getId(),
                PaymentStatus.PENDING,
                startDate,
                endDate,
                farmerId,
                search == null ? "" : search,
                pageable
        ).map(SupplierBillingMapper::toResponse);
    }
}
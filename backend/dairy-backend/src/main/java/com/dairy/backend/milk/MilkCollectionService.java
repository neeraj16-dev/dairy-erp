package com.dairy.backend.milk;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.dashboard.dto.MilkTrendResponse;
import com.dairy.backend.farmer.Farmer;
import com.dairy.backend.farmer.FarmerRepository;
import com.dairy.backend.farmer.FarmerStatus;
import com.dairy.backend.milk.dto.MilkCollectionRequest;
import com.dairy.backend.milk.dto.MilkCollectionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MilkCollectionService {

    private final MilkCollectionRepository repository;
    private final FarmerRepository farmerRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByUsername(username)
                .orElseThrow();
    }

    // 🔥 ADD ENTRY
    public MilkCollectionResponse addEntry(MilkCollectionRequest request) {
        User user = getCurrentUser();

        Farmer farmer = farmerRepository.findById(request.getFarmerId())
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        // 🔒 Ownership check
        if (!farmer.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        // 🔥 Active farmer check
        if (farmer.getStatus() != FarmerStatus.ACTIVE) {
            throw new RuntimeException("Farmer is inactive");
        }

        double rate = calculateRate(request.getFat());
        double total = rate * request.getQuantity();

        MilkCollection entry = MilkCollection.builder()
                .farmer(farmer)
                .date(request.getDate())
                .type(request.getType())
                .quantity(request.getQuantity())
                .fat(request.getFat())
                .rate(rate)
                .totalAmount(total)
                .status(PaymentStatus.PENDING) // 🔥 default
                .build();

        return MilkCollectionMapper.toResponse(repository.save(entry));
    }

    // 🔥 GET ALL
    public Page<MilkCollectionResponse> getEntries(
            int page,
            int size,
            int year,
            int month,
            MilkType type,
            String search
    ) {
        User user = getCurrentUser();

        Pageable pageable = PageRequest.of(page, size);

        return repository.searchEntries(
                user.getId(),
                year,
                month,
                type,
                search.toLowerCase(),
                pageable
        ).map(MilkCollectionMapper::toResponse);
    }

    // 🔥 RATE LOGIC (can upgrade later)
    private double calculateRate(double fat) {
        return 30 + (fat * 2); // simple logic for now
    }

    public MilkCollectionResponse updateEntry(Long id, MilkCollectionRequest request) {
        User user = getCurrentUser();

        MilkCollection existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entry not found"));

        // 🔒 Ownership check
        if (!existing.getFarmer().getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        // 🔥 Fetch farmer again (in case changed)
        Farmer farmer = farmerRepository.findById(request.getFarmerId())
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        if (!farmer.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        if (farmer.getStatus() != FarmerStatus.ACTIVE) {
            throw new RuntimeException("Farmer is inactive");
        }

        // 🔥 Recalculate
        double rate = calculateRate(request.getFat());
        double total = rate * request.getQuantity();

        // ✅ Update fields
        existing.setFarmer(farmer);
        existing.setDate(request.getDate());
        existing.setType(request.getType());
        existing.setQuantity(request.getQuantity());
        existing.setFat(request.getFat());
        existing.setRate(rate);
        existing.setTotalAmount(total);

        // ⚠️ Do NOT change status here (billing will handle it)

        return MilkCollectionMapper.toResponse(repository.save(existing));
    }

    public void deleteEntry(Long id) {
        User user = getCurrentUser();

        MilkCollection entry = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entry not found"));

        // 🔒 Ownership check
        if (!entry.getFarmer().getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        repository.delete(entry);
    }

    public double getMilkCollected(Integer year, Integer month) {
        User user = getCurrentUser();
        return repository.getMilkCollected(user.getId(), year, month);
    }

    public List<MilkTrendResponse> getMilkTrends() {

        LocalDate endDate = LocalDate.now().withDayOfMonth(1);
        LocalDate startDate = endDate.minusMonths(5);

        List<Object[]> data = repository.getMilkTrends(startDate, endDate.plusMonths(1));

        return data.stream()
                .map(row -> new MilkTrendResponse(
                        (String) row[0],
                        row[1] == null ? 0 : ((Number) row[1]).doubleValue()
                ))
                .toList();
    }
}
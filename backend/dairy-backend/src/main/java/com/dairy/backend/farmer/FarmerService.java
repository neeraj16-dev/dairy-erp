package com.dairy.backend.farmer;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.farmer.dto.FarmerDropdownResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.dairy.backend.farmer.dto.FarmerResponse;
import com.dairy.backend.farmer.dto.FarmerRequest;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FarmerService {

    private final FarmerRepository farmerRepository;
    private final UserRepository userRepository;

    // 🔥 SAME LOGIC as your getCurrentProfile()
    private User getCurrentUser() {
        String username = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByUsername(username)
                .orElseThrow();
    }

    // 🔸 ADD FARMER
    public FarmerResponse addFarmer(FarmerRequest request) {
        User user = getCurrentUser();

        Farmer farmer = Farmer.builder()
                .name(request.getName())
                .village(request.getVillage())
                .address(request.getAddress())
                .phone(request.getPhone())
                .joinDate(request.getJoinDate())
                .status(request.getStatus() != null ? request.getStatus() : FarmerStatus.ACTIVE)
                .user(user)
                .farmerCode(generateFarmerCode(user))
                .build();

        return FarmerMapper.toResponse(farmerRepository.save(farmer));
    }

    // 🔸 GET FARMERS (WITH SEARCH)
    public Page<FarmerResponse> getMyFarmers(String search, int page, int size) {
        User user = getCurrentUser();

        Pageable pageable = PageRequest.of(page, size);

        Page<Farmer> farmersPage;

        if (search != null && !search.trim().isEmpty()) {
            farmersPage = farmerRepository.searchFarmers(
                    user.getId(),
                    search.trim(),
                    pageable
            );
        } else {
            farmersPage = farmerRepository.findByUserId(user.getId(), pageable);
        }

        return farmersPage.map(FarmerMapper::toResponse);
    }

    // 🔸 UPDATE FARMER
    public FarmerResponse updateFarmer(Long id, FarmerRequest request) {
        User user = getCurrentUser();

        Farmer existing = farmerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        existing.setName(request.getName());
        existing.setVillage(request.getVillage());
        existing.setAddress(request.getAddress());
        existing.setPhone(request.getPhone());
        existing.setJoinDate(request.getJoinDate());
        existing.setStatus(request.getStatus());

        return FarmerMapper.toResponse(farmerRepository.save(existing));
    }

    // 🔸 DELETE FARMER
    public void deleteFarmer(Long id) {
        User user = getCurrentUser();

        Farmer farmer = farmerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        if (!farmer.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not allowed");
        }

        farmerRepository.delete(farmer);
    }

    // 🔥 Farmer Code per user
    private String generateFarmerCode(User user) {
        String maxCode = farmerRepository.findMaxFarmerCode(user.getId());

        if (maxCode == null) {
            return "F001";
        }

        int num = Integer.parseInt(maxCode.substring(1));
        return "F" + String.format("%03d", num + 1);
    }

    public List<FarmerDropdownResponse> getDropdownFarmers(String search) {
        User user = getCurrentUser();

        if (search == null) search = "";

        return farmerRepository.searchDropdown(user.getId(), search);
    }
}

package com.dairy.backend.farmer;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FarmerRepository extends JpaRepository<Farmer, Long> {

    List<Farmer> findByUserId(Long userId);

    long countByUserId(Long userId);

    List<Farmer> findByUserIdAndNameContainingIgnoreCaseOrUserIdAndVillageContainingIgnoreCaseOrUserIdAndPhoneContainingIgnoreCaseOrUserIdAndFarmerCodeContainingIgnoreCase(
            Long userId1, String name,
            Long userId2, String village,
            Long userId3, String phone,
            Long userId4, String code
    );
}
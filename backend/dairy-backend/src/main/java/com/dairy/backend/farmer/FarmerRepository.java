package com.dairy.backend.farmer;

import com.dairy.backend.farmer.dto.FarmerDropdownResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface FarmerRepository extends JpaRepository<Farmer, Long> {

    Page<Farmer> findByUserId(Long userId, Pageable pageable);

    long countByUserId(Long userId);

    @Query("""
        SELECT f FROM Farmer f
        WHERE f.user.id = :userId AND (
            LOWER(f.name) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(f.village) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(f.phone) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(f.farmerCode) LIKE LOWER(CONCAT('%', :search, '%'))
        )
    """)
    Page<Farmer> searchFarmers(Long userId, String search, Pageable pageable);

    @Query("SELECT MAX(f.farmerCode) FROM Farmer f WHERE f.user.id = :userId")
    String findMaxFarmerCode(Long userId);

    @Query("""
        SELECT new com.dairy.backend.farmer.dto.FarmerDropdownResponse(
            f.id, f.name, f.farmerCode
        )
        FROM Farmer f
        WHERE f.user.id = :userId
        AND f.status = 'ACTIVE'
        AND (
            LOWER(f.name) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(f.farmerCode) LIKE LOWER(CONCAT('%', :search, '%'))
        )
    """)
    List<FarmerDropdownResponse> searchDropdown(
            Long userId,
            String search
    );
}
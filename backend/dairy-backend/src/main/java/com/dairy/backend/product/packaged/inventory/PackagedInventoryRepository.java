package com.dairy.backend.product.packaged.inventory;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface PackagedInventoryRepository extends JpaRepository<PackagedInventory, Long> {

    List<PackagedInventory> findByUserIdAndPackagedTypeIdOrderByProductionDateAsc(
            Long userId, Long packagedTypeId
    );

    Optional<PackagedInventory> findByLotIdAndUserId(String lotId, Long userId);

    @Query("""
        SELECT p.packagedType.id, SUM(p.remainingUnits)
        FROM PackagedInventory p
        WHERE p.user.id = :userId
        GROUP BY p.packagedType.id
    """)
    List<Object[]> getSummary(Long userId);
}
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

    @Query("""
        SELECT COALESCE(SUM(pi.remainingUnits), 0)
        FROM PackagedInventory pi
        WHERE pi.user.id = :userId
        AND pi.packagedType.id = :packagedTypeId
    """)
    Integer getAvailableStock(Long userId, Long packagedTypeId);

    @Query("""
        SELECT COUNT(p)
        FROM PackagedProductType p
        WHERE p.user.id = :userId
        AND (
            SELECT COALESCE(SUM(i.remainingUnits), 0)
            FROM PackagedInventory i
            WHERE i.packagedType.id = p.id
        ) < 5
    """)
    Long countLowStockItems(Long userId);
}
package com.dairy.backend.product.packaged.type;

import com.dairy.backend.milk.MilkType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PackagedProductTypeRepository extends JpaRepository<PackagedProductType, Long> {

    List<PackagedProductType> findByUserId(Long userId);

    Optional<PackagedProductType> findByUserIdAndProductIdAndUnitSize(
            Long userId,
            Long productId,
            double unitSize
    );

    Optional<PackagedProductType> findByUserIdAndProductIdAndUnitSizeAndMilkType(
            Long userId,
            Long productId,
            double unitSize,
            MilkType milkType
    );
}

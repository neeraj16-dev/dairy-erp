package com.dairy.backend.milk;

import com.dairy.backend.farmer.dto.FarmerDropdownResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface MilkCollectionRepository extends JpaRepository<MilkCollection, Long> {

    List<MilkCollection> findByFarmerUserId(Long userId);

        @Query("""
        SELECT m FROM MilkCollection m
        WHERE m.farmer.user.id = :userId
        AND YEAR(m.date) = :year
        AND MONTH(m.date) = :month
        AND (:type IS NULL OR m.type = :type)
        AND (
            LOWER(m.farmer.name) LIKE LOWER(CONCAT('%', :search, '%'))
            OR CAST(m.date AS string) LIKE CONCAT('%', :search, '%')
            OR CAST(m.fat AS string) LIKE CONCAT('%', :search, '%')
            )
        """)
        Page<MilkCollection> searchEntries(
                Long userId,
                int year,
                int month,
                MilkType type,
                String search,
                Pageable pageable
        );

    @Query("SELECT COALESCE(SUM(m.quantity),0) FROM MilkCollection m WHERE m.farmer.user.id = :userId AND m.type = :type")
    double sumByUserAndType(Long userId, MilkType type);

    @Query("""
        SELECT COALESCE(SUM(m.quantity), 0)
        FROM MilkCollection m
        WHERE m.farmer.user.id = :userId
        AND (:year IS NULL OR EXTRACT(YEAR FROM m.date) = :year)
        AND (:month IS NULL OR EXTRACT(MONTH FROM m.date) = :month)
    """)
    Double getMilkCollected(Long userId, Integer year, Integer month);

    @Query("""
        SELECT FUNCTION('TO_CHAR', m.date, 'Mon'), SUM(m.quantity)
        FROM MilkCollection m
        WHERE m.date BETWEEN :startDate AND :endDate
        GROUP BY FUNCTION('TO_CHAR', m.date, 'Mon'),
                 FUNCTION('DATE_TRUNC', 'month', m.date)
        ORDER BY FUNCTION('DATE_TRUNC', 'month', m.date)
    """)
    List<Object[]> getMilkTrends(
            LocalDate startDate,
            LocalDate endDate
    );
}
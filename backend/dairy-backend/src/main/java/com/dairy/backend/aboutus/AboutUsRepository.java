package com.dairy.backend.aboutus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AboutUsRepository extends JpaRepository<AboutUs, Long> {

    List<AboutUs> findByUserId(Long userId);
}

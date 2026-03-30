package com.dairy.backend.farmer;

import com.dairy.backend.farmer.dto.FarmerDropdownResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;
import com.dairy.backend.farmer.dto.FarmerResponse;
import com.dairy.backend.farmer.dto.FarmerRequest;


import java.util.List;

@RestController
@RequestMapping("/api/farmers")
@RequiredArgsConstructor
public class FarmerController {

    private final FarmerService farmerService;

    @PostMapping
    public FarmerResponse addFarmer(@RequestBody FarmerRequest request) {
        return farmerService.addFarmer(request);
    }

    @GetMapping
    public Page<FarmerResponse> getFarmers(
            @RequestParam(required = false, defaultValue = "") String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return farmerService.getMyFarmers(search, page, size);
    }

    @PutMapping("/{id}")
    public FarmerResponse updateFarmer(@PathVariable Long id,
                                       @RequestBody FarmerRequest request) {
        return farmerService.updateFarmer(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteFarmer(@PathVariable Long id) {
        farmerService.deleteFarmer(id);
    }

    @GetMapping("/dropdown")
    public List<FarmerDropdownResponse> getDropdownFarmers(
            @RequestParam(defaultValue = "") String search
    ) {
        return farmerService.getDropdownFarmers(search);
    }
}
package com.dairy.backend.farmer;

import lombok.RequiredArgsConstructor;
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
    public List<FarmerResponse> getFarmers(
            @RequestParam(required = false) String search) {
        return farmerService.getMyFarmers(search);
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
}
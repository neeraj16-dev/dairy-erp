package com.dairy.backend.stock.adjustment;

import com.dairy.backend.milk.MilkType;
import com.dairy.backend.stock.adjustment.dto.StockAdjustmentRequest;
import com.dairy.backend.stock.adjustment.dto.StockAdjustmentResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stock-adjustments")
@RequiredArgsConstructor
public class StockAdjustmentController {

    private final StockAdjustmentService service;

    @PostMapping
    public StockAdjustmentResponse add(@RequestBody StockAdjustmentRequest request) {
        return service.addAdjustment(request);
    }

    @GetMapping
    public Page<StockAdjustmentResponse> get(
            @RequestParam int year,
            @RequestParam int month,
            @RequestParam(required = false) MilkType type,
            @RequestParam(defaultValue = "") String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return service.getAdjustments(page, size, year, month, type, search);
    }

    @PutMapping("/{id}")
    public StockAdjustmentResponse update(
            @PathVariable Long id,
            @RequestBody StockAdjustmentRequest request
    ) {
        return service.updateAdjustment(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteAdjustment(id);
    }
}

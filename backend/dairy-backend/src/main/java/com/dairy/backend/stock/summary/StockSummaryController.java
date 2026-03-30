package com.dairy.backend.stock.summary;

import com.dairy.backend.stock.summary.dto.StockSummaryResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stock")
@RequiredArgsConstructor
public class StockSummaryController {

    private final StockSummaryService service;

    @GetMapping("/summary")
    public StockSummaryResponse getSummary() {
        return service.getStockSummary();
    }

}

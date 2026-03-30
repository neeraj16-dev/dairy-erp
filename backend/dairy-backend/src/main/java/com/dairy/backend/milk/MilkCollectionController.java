package com.dairy.backend.milk;

import com.dairy.backend.milk.dto.MilkCollectionRequest;
import com.dairy.backend.milk.dto.MilkCollectionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/milk-collection")
@RequiredArgsConstructor
public class MilkCollectionController {

    private final MilkCollectionService service;

    @PostMapping
    public MilkCollectionResponse addEntry(@RequestBody MilkCollectionRequest request) {
        return service.addEntry(request);
    }

    @GetMapping
    public Page<MilkCollectionResponse> getEntries(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam int year,
            @RequestParam int month,
            @RequestParam(required = false) MilkType type,
            @RequestParam(defaultValue = "") String search
    ) {
        return service.getEntries(page, size, year, month, type, search);
    }

    @PutMapping("/{id}")
    public MilkCollectionResponse updateEntry(
            @PathVariable Long id,
            @RequestBody MilkCollectionRequest request
    ) {
        return service.updateEntry(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteEntry(@PathVariable Long id) {
        service.deleteEntry(id);
    }
}
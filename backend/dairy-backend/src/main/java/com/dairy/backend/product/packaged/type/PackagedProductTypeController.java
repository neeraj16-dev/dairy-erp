package com.dairy.backend.product.packaged.type;

import com.dairy.backend.product.packaged.type.dto.PackagedProductTypeRequest;
import com.dairy.backend.product.packaged.type.dto.PackagedProductTypeResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packaged/type")
@RequiredArgsConstructor
public class PackagedProductTypeController {

    private final PackagedProductTypeService service;

    @PostMapping
    public PackagedProductTypeResponse add(@RequestBody PackagedProductTypeRequest request) {
        return service.add(request);
    }

    @PutMapping("/{id}")
    public PackagedProductTypeResponse update(@PathVariable Long id,
                                              @RequestBody PackagedProductTypeRequest request) {
        return service.update(id, request);
    }

    @GetMapping
    public List<PackagedProductTypeResponse> getAll() {
        return service.getAll();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}

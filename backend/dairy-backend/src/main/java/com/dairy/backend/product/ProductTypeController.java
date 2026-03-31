package com.dairy.backend.product;

import com.dairy.backend.product.dto.ProductTypeRequest;
import com.dairy.backend.product.dto.ProductTypeResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/product-types")
@RequiredArgsConstructor
public class ProductTypeController {

    private final ProductTypeService service;

    @PostMapping
    public ProductTypeResponse add(@RequestBody ProductTypeRequest request) {
        return service.add(request);
    }

    @GetMapping
    public List<ProductTypeResponse> getAll() {
        return service.getAll();
    }

    @PutMapping("/{id}")
    public ProductTypeResponse update(@PathVariable Long id,
                                      @RequestBody ProductTypeRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}

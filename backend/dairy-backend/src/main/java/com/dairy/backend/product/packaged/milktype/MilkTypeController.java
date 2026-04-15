package com.dairy.backend.product.packaged.milktype;

import com.dairy.backend.product.packaged.milktype.dto.MilkTypeResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/milk-types")
@RequiredArgsConstructor
public class MilkTypeController {

    private final MilkTypeService service;

    @GetMapping
    public List<MilkTypeResponse> getAll() {
        return service.getMilkTypes();
    }
}

package com.dairy.backend.product.packaged;


import com.dairy.backend.product.packaged.dto.PackagedTransactionRequest;
import com.dairy.backend.product.packaged.dto.PackagedTransactionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/products/packaged")
@RequiredArgsConstructor
public class PackagedTransactionController {

    private final PackagedTransactionService service;

    @PostMapping
    public PackagedTransactionResponse add(@RequestBody PackagedTransactionRequest request) {
        return service.add(request);
    }
}

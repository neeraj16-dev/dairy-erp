package com.dairy.backend.product.packaged.milktype;

import com.dairy.backend.milk.MilkType;
import com.dairy.backend.product.packaged.milktype.dto.MilkTypeResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MilkTypeService {

    public List<MilkTypeResponse> getMilkTypes() {
        return List.of(
                new MilkTypeResponse(MilkType.COW, "L"),
                new MilkTypeResponse(MilkType.BUFFALO, "L")
        );
    }
}
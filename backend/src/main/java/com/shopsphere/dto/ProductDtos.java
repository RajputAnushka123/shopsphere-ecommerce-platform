package com.shopsphere.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.util.List;

public class ProductDtos {
    public record SpecItem(String label, String value) {}

    public record ProductRequest(
            @NotBlank String name,
            String sku,
            @NotNull Long categoryId,
            @NotNull @Positive BigDecimal price,
            BigDecimal compareAtPrice,
            @NotNull Integer stock,
            String description,
            String image,
            Boolean featured
    ) {}

    public record ProductResponse(
            Long id,
            String sku,
            String name,
            Long categoryId,
            String categorySlug,
            String categoryName,
            BigDecimal price,
            BigDecimal compareAtPrice,
            Double rating,
            Integer reviewCount,
            Integer stock,
            Integer popularity,
            boolean featured,
            boolean bestSeller,
            boolean specialOffer,
            String status,
            String image,
            List<String> gallery,
            String description,
            List<SpecItem> specs
    ) {}
}

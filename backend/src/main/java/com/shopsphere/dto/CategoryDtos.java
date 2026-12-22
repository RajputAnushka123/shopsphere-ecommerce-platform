package com.shopsphere.dto;

import jakarta.validation.constraints.NotBlank;

public class CategoryDtos {
    public record CategoryRequest(
            @NotBlank String name,
            String description,
            String icon
    ) {}

    public record CategoryResponse(
            Long id,
            String slug,
            String name,
            String description,
            String icon
    ) {}
}

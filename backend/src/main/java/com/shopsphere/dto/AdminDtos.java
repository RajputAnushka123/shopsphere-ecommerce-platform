package com.shopsphere.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class AdminDtos {
    public record CustomerResponse(
            String id,
            Long numericId,
            String name,
            String email,
            String registeredAt,
            int ordersCount,
            String status,
            String phone,
            String address
    ) {}

    public record CustomerStatusRequest(@NotBlank String status) {}

    public record StockUpdateRequest(@NotNull @Min(0) Integer stock) {}
}

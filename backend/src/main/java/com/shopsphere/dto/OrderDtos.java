package com.shopsphere.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;

public class OrderDtos {
    public record AddressDto(
            @NotBlank String fullName,
            @NotBlank String street,
            @NotBlank String city,
            @NotBlank String postalCode,
            @NotBlank String phone
    ) {}

    public record OrderItemRequest(
            @NotNull Long productId,
            @NotNull Integer quantity
    ) {}

    public record PlaceOrderRequest(
            @Valid @NotNull AddressDto address,
            @NotBlank String paymentMethod,
            @NotEmpty List<@Valid OrderItemRequest> items
    ) {}

    public record OrderItemResponse(
            Long productId,
            String name,
            BigDecimal price,
            Integer quantity,
            String image
    ) {}

    public record OrderResponse(
            String id,
            String customerId,
            String customerName,
            String customerEmail,
            String date,
            String status,
            String paymentMethod,
            AddressDto address,
            List<OrderItemResponse> items,
            BigDecimal subtotal,
            BigDecimal tax,
            BigDecimal shipping,
            BigDecimal total
    ) {}

    public record OrderStatusRequest(@NotBlank String status) {}
}

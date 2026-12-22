package com.shopsphere.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopsphere.dto.AdminDtos.CustomerResponse;
import com.shopsphere.dto.CategoryDtos.CategoryResponse;
import com.shopsphere.dto.OrderDtos.*;
import com.shopsphere.dto.ProductDtos.*;
import com.shopsphere.model.*;
import org.springframework.stereotype.Service;

import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class MapperService {

    private final ObjectMapper objectMapper;
    private static final DateTimeFormatter DATE_FMT =
            DateTimeFormatter.ofPattern("MMM dd, yyyy").withZone(ZoneId.systemDefault());

    public MapperService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public ProductResponse toProductResponse(Product p) {
        List<String> gallery = parseList(p.getGalleryJson(), new TypeReference<>() {}, List.of(p.getImageUrl()));
        List<SpecItem> specs = parseList(p.getSpecsJson(), new TypeReference<>() {}, List.of());

        return new ProductResponse(
                p.getId(),
                p.getSku(),
                p.getName(),
                p.getCategory().getId(),
                p.getCategory().getSlug(),
                p.getCategory().getName(),
                p.getPrice(),
                p.getCompareAtPrice(),
                p.getRating(),
                p.getReviewCount(),
                p.getStock(),
                p.getPopularity(),
                p.isFeatured(),
                p.isBestSeller(),
                p.isSpecialOffer(),
                p.getStatus().name(),
                p.getImageUrl(),
                gallery,
                p.getDescription(),
                specs
        );
    }

    public CategoryResponse toCategoryResponse(Category c) {
        return new CategoryResponse(c.getId(), c.getSlug(), c.getName(), c.getDescription(), c.getIcon());
    }

    public OrderResponse toOrderResponse(Order o) {
        List<OrderItemResponse> itemDtos = o.getItems().stream()
                .map(i -> new OrderItemResponse(
                        i.getProductId(),
                        i.getProductName(),
                        i.getUnitPrice(),
                        i.getQuantity(),
                        i.getImageUrl()
                ))
                .toList();

        return new OrderResponse(
                o.getOrderCode(),
                o.getUser() != null ? "CUST-" + (100 + o.getUser().getId()) : "GUEST",
                o.getFullName(),
                o.getCustomerEmail(),
                DATE_FMT.format(o.getCreatedAt()),
                o.getStatus().name(),
                o.getPaymentMethod(),
                new AddressDto(o.getFullName(), o.getStreetAddress(), o.getCity(), o.getPostalCode(), o.getPhone()),
                itemDtos,
                o.getSubtotal(),
                o.getTax(),
                o.getShipping(),
                o.getTotalAmount()
        );
    }

    public CustomerResponse toCustomerResponse(User u, int ordersCount) {
        String statusLabel = u.getStatus() == User.Status.ACTIVE ? "Active" : "Suspended";
        return new CustomerResponse(
                "CUST-" + (100 + u.getId()),
                u.getId(),
                u.getFullName(),
                u.getEmail(),
                DATE_FMT.format(u.getCreatedAt()),
                ordersCount,
                statusLabel,
                u.getPhone() != null ? u.getPhone() : "",
                u.getDefaultAddress() != null ? u.getDefaultAddress() : ""
        );
    }

    public String toJson(Object value) {
        try {
            return objectMapper.writeValueAsString(value);
        } catch (Exception e) {
            return "[]";
        }
    }

    private <T> T parseList(String json, TypeReference<T> ref, T fallback) {
        if (json == null || json.isBlank()) return fallback;
        try {
            return objectMapper.readValue(json, ref);
        } catch (Exception e) {
            return fallback;
        }
    }
}

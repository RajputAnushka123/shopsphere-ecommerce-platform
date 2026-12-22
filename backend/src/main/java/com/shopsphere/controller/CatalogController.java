package com.shopsphere.controller;

import com.shopsphere.dto.CategoryDtos.CategoryResponse;
import com.shopsphere.dto.ProductDtos.ProductResponse;
import com.shopsphere.repository.CategoryRepository;
import com.shopsphere.repository.ProductRepository;
import com.shopsphere.service.MapperService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CatalogController {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final MapperService mapper;

    public CatalogController(ProductRepository productRepository, CategoryRepository categoryRepository, MapperService mapper) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.mapper = mapper;
    }

    @GetMapping("/products")
    public List<ProductResponse> listProducts() {
        return productRepository.findAll().stream()
                .map(mapper::toProductResponse)
                .toList();
    }

    @GetMapping("/products/{id}")
    public ProductResponse getProduct(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(mapper::toProductResponse)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));
    }

    @GetMapping("/categories")
    public List<CategoryResponse> listCategories() {
        return categoryRepository.findAll().stream()
                .map(mapper::toCategoryResponse)
                .toList();
    }
}

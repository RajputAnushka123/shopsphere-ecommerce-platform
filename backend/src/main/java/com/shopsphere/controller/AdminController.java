package com.shopsphere.controller;

import com.shopsphere.dto.AdminDtos.*;
import com.shopsphere.dto.CategoryDtos.*;
import com.shopsphere.dto.OrderDtos.*;
import com.shopsphere.dto.ProductDtos.*;
import com.shopsphere.model.*;
import com.shopsphere.repository.*;
import com.shopsphere.service.MapperService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final MapperService mapper;

    public AdminController(
            ProductRepository productRepository,
            CategoryRepository categoryRepository,
            OrderRepository orderRepository,
            UserRepository userRepository,
            MapperService mapper) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.mapper = mapper;
    }

    // Products
    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponse createProduct(@Valid @RequestBody ProductRequest req) {
        Category cat = categoryRepository.findById(req.categoryId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Category not found"));

        Product p = new Product();
        String sku = (req.sku() != null && !req.sku().isBlank())
                ? req.sku().trim()
                : "SS-PRD-" + (100 + productRepository.count() + 1);
        p.setSku(sku);
        p.setName(req.name().trim());
        p.setCategory(cat);
        p.setPrice(req.price());
        p.setCompareAtPrice(req.compareAtPrice());
        p.setStock(Math.max(0, req.stock()));
        p.setStatus(p.getStock() == 0 ? Product.Status.OUT_OF_STOCK : Product.Status.ACTIVE);
        p.setFeatured(Boolean.TRUE.equals(req.featured()));
        String img = (req.image() != null && !req.image().isBlank()) ? req.image() : "/images/headphones.jpg";
        p.setImageUrl(img);
        p.setGalleryJson(mapper.toJson(List.of(img)));
        p.setDescription(req.description() != null ? req.description() : "Precision-crafted hardware designed for everyday reliability.");
        p.setSpecsJson(mapper.toJson(List.of(new SpecItem("SKU", sku))));

        return mapper.toProductResponse(productRepository.save(p));
    }

    @PutMapping("/products/{id}")
    public ProductResponse updateProduct(@PathVariable Long id, @Valid @RequestBody ProductRequest req) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));
        Category cat = categoryRepository.findById(req.categoryId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Category not found"));

        p.setName(req.name().trim());
        if (req.sku() != null && !req.sku().isBlank()) p.setSku(req.sku().trim());
        p.setCategory(cat);
        p.setPrice(req.price());
        p.setCompareAtPrice(req.compareAtPrice());
        p.setStock(Math.max(0, req.stock()));
        p.setStatus(p.getStock() == 0 ? Product.Status.OUT_OF_STOCK : Product.Status.ACTIVE);
        if (req.description() != null) p.setDescription(req.description());
        if (req.image() != null && !req.image().isBlank()) p.setImageUrl(req.image());

        return mapper.toProductResponse(productRepository.save(p));
    }

    @DeleteMapping("/products/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProduct(@PathVariable Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found");
        }
        productRepository.deleteById(id);
    }

    // Inventory
    @PatchMapping("/inventory/{id}")
    public ProductResponse updateStock(@PathVariable Long id, @Valid @RequestBody StockUpdateRequest req) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));
        p.setStock(req.stock());
        p.setStatus(req.stock() == 0 ? Product.Status.OUT_OF_STOCK : Product.Status.ACTIVE);
        return mapper.toProductResponse(productRepository.save(p));
    }

    // Categories
    @PostMapping("/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryResponse createCategory(@Valid @RequestBody CategoryRequest req) {
        Category c = new Category();
        c.setName(req.name().trim());
        c.setSlug(req.name().trim().toLowerCase().replaceAll("[^a-z0-9]+", "-"));
        c.setDescription(req.description() != null ? req.description() : "Curated product collection.");
        c.setIcon(req.icon() != null && !req.icon().isBlank() ? req.icon() : "tag");
        return mapper.toCategoryResponse(categoryRepository.save(c));
    }

    @PutMapping("/categories/{id}")
    public CategoryResponse updateCategory(@PathVariable Long id, @Valid @RequestBody CategoryRequest req) {
        Category c = categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
        c.setName(req.name().trim());
        if (req.description() != null) c.setDescription(req.description());
        return mapper.toCategoryResponse(categoryRepository.save(c));
    }

    @DeleteMapping("/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(@PathVariable Long id) {
        categoryRepository.deleteById(id);
    }

    // Orders
    @GetMapping("/orders")
    public List<OrderResponse> listAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(mapper::toOrderResponse)
                .toList();
    }

    @PatchMapping("/orders/{orderCode}/status")
    public OrderResponse updateOrderStatus(@PathVariable String orderCode, @Valid @RequestBody OrderStatusRequest req) {
        Order o = orderRepository.findByOrderCode(orderCode)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));
        try {
            o.setStatus(Order.Status.valueOf(req.status()));
        } catch (IllegalArgumentException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid order status: " + req.status());
        }
        return mapper.toOrderResponse(orderRepository.save(o));
    }

    // Customers
    @GetMapping("/customers")
    public List<CustomerResponse> listCustomers() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.CUSTOMER)
                .map(u -> mapper.toCustomerResponse(u, orderRepository.findByUserIdOrderByCreatedAtDesc(u.getId()).size()))
                .toList();
    }

    @PatchMapping("/customers/{id}/status")
    public CustomerResponse updateCustomerStatus(@PathVariable Long id, @Valid @RequestBody CustomerStatusRequest req) {
        User u = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found"));
        u.setStatus("Active".equalsIgnoreCase(req.status()) ? User.Status.ACTIVE : User.Status.SUSPENDED);
        User saved = userRepository.save(u);
        return mapper.toCustomerResponse(saved, orderRepository.findByUserIdOrderByCreatedAtDesc(saved.getId()).size());
    }
}

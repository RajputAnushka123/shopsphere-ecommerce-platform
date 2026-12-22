package com.shopsphere.controller;

import com.shopsphere.dto.OrderDtos.*;
import com.shopsphere.model.*;
import com.shopsphere.repository.OrderRepository;
import com.shopsphere.repository.ProductRepository;
import com.shopsphere.repository.UserRepository;
import com.shopsphere.service.MapperService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final MapperService mapper;

    public OrderController(OrderRepository orderRepository, ProductRepository productRepository, UserRepository userRepository, MapperService mapper) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.mapper = mapper;
    }

    @GetMapping("/my")
    public List<OrderResponse> myOrders(Authentication auth) {
        User user = userRepository.findByEmailIgnoreCase(auth.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        return orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(mapper::toOrderResponse)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public OrderResponse placeOrder(@Valid @RequestBody PlaceOrderRequest req, Authentication auth) {
        User user = userRepository.findByEmailIgnoreCase(auth.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        Order order = new Order();
        order.setOrderCode("#ORD-" + (8585 + orderRepository.count()));
        order.setUser(user);
        order.setFullName(req.address().fullName().trim());
        order.setCustomerEmail(user.getEmail());
        order.setStreetAddress(req.address().street().trim());
        order.setCity(req.address().city().trim());
        order.setPostalCode(req.address().postalCode().trim());
        order.setPhone(req.address().phone().trim());
        order.setPaymentMethod("card".equalsIgnoreCase(req.paymentMethod())
                ? "Visa ending in 4242 (Simulated)"
                : "Cash on Delivery");
        order.setStatus(Order.Status.Processing);

        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderItemRequest itemReq : req.items()) {
            Product product = productRepository.findById(itemReq.productId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Product not found: " + itemReq.productId()));

            if (itemReq.quantity() <= 0 || product.getStock() < itemReq.quantity()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Insufficient stock for " + product.getName());
            }

            int nextStock = product.getStock() - itemReq.quantity();
            product.setStock(nextStock);
            product.setStatus(nextStock == 0 ? Product.Status.OUT_OF_STOCK : Product.Status.ACTIVE);
            productRepository.save(product);

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setUnitPrice(product.getPrice());
            item.setQuantity(itemReq.quantity());
            item.setImageUrl(product.getImageUrl());
            order.getItems().add(item);

            subtotal = subtotal.add(product.getPrice().multiply(BigDecimal.valueOf(itemReq.quantity())));
        }

        BigDecimal shipping = subtotal.compareTo(BigDecimal.valueOf(100)) >= 0 ? BigDecimal.ZERO : BigDecimal.valueOf(12);
        BigDecimal tax = subtotal.multiply(BigDecimal.valueOf(0.08)).setScale(2, RoundingMode.HALF_UP);
        BigDecimal total = subtotal.add(tax).add(shipping).setScale(2, RoundingMode.HALF_UP);

        order.setSubtotal(subtotal.setScale(2, RoundingMode.HALF_UP));
        order.setShipping(shipping.setScale(2, RoundingMode.HALF_UP));
        order.setTax(tax);
        order.setTotalAmount(total);

        return mapper.toOrderResponse(orderRepository.save(order));
    }

    @PatchMapping("/{orderCode}/cancel")
    @Transactional
    public OrderResponse cancelOrder(@PathVariable String orderCode, Authentication auth) {
        Order order = orderRepository.findByOrderCode(orderCode)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));

        if (order.getUser() == null || !order.getUser().getEmail().equalsIgnoreCase(auth.getName())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not allowed to cancel this order");
        }
        if (order.getStatus() != Order.Status.Processing) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only Processing orders can be cancelled");
        }

        order.setStatus(Order.Status.Cancelled);
        return mapper.toOrderResponse(orderRepository.save(order));
    }
}

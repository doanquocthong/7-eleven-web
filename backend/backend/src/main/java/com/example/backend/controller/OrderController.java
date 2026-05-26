package com.example.backend.controller;

import com.example.backend.dto.request.order.CreateOrderRequest;
import com.example.backend.dto.response.order.OrderDetailResponse;
import com.example.backend.dto.response.order.OrderResponse;
import com.example.backend.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api")
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/orders")
    public OrderDetailResponse createOrder(@Valid @RequestBody CreateOrderRequest request) {
        return orderService.createOrder(request);
    }

    @GetMapping("/admin/orders")
    public List<OrderResponse> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/admin/orders/{id}")
    public OrderDetailResponse getOrderById(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }
}

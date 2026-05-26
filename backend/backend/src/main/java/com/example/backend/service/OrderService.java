package com.example.backend.service;

import com.example.backend.dto.request.order.CreateOrderRequest;
import com.example.backend.dto.response.order.OrderDetailResponse;
import com.example.backend.dto.response.order.OrderResponse;

import java.util.List;

public interface OrderService {

    OrderDetailResponse createOrder(CreateOrderRequest request);

    List<OrderResponse> getAllOrders();

    OrderDetailResponse getOrderById(Long id);
}
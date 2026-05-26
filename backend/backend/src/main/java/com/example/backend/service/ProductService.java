package com.example.backend.service;

import com.example.backend.dto.request.product.CreateProductRequest;
import com.example.backend.dto.request.product.UpdateProductRequest;
import com.example.backend.dto.response.product.ProductDetailResponse;
import com.example.backend.dto.response.product.ProductResponse;

import java.util.List;

public interface ProductService {

    List<ProductResponse> getAllProducts();

    ProductDetailResponse getProductById(Long id);

    ProductDetailResponse createProduct(CreateProductRequest request);

    ProductDetailResponse updateProduct(Long id, UpdateProductRequest request);

    void deleteProduct(Long id);
}

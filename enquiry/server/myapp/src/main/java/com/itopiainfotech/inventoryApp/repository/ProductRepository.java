package com.itopiainfotech.inventoryApp.repository;

import com.itopiainfotech.inventoryApp.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;


public interface ProductRepository extends JpaRepository<Product, Long> {
}

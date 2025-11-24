package com.itopiainfotech.inventoryApp.repository;

import com.itopiainfotech.inventoryApp.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InventoryRepository extends JpaRepository<Inventory,Long> {
    Inventory findByProductId(Long productId);

}

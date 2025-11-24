package com.itopiainfotech.inventoryApp.repository;

import com.itopiainfotech.inventoryApp.entity.StockMovement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StockMovementRepository extends JpaRepository<StockMovement,Long> {
    List<StockMovement> getByProduct_Id(Long productId);
}

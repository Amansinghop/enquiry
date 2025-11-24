package com.itopiainfotech.inventoryApp.services;

import com.itopiainfotech.inventoryApp.entity.Inventory;
import com.itopiainfotech.inventoryApp.entity.StockMovement;
import com.itopiainfotech.inventoryApp.repository.StockMovementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
@Service
@Transactional
public class StockMovementService {
    @Autowired
    StockMovementRepository stockMovementRepository;
    @Autowired
    Inventoryservice inventoryservice;
    public List<StockMovement> getAll(){
        return stockMovementRepository.findAll();
    }


    public List<StockMovement> getByProductId (Long id){
        return stockMovementRepository.getByProduct_Id(id);
    }
    @Transactional
    public void save(StockMovement stockMovement) {
        stockMovementRepository.save(stockMovement);

        Inventory inventory = inventoryservice.findByProductId(stockMovement.getProduct().getId());
        if (inventory == null) {
            throw new RuntimeException("Inventory not found for product ID: " + stockMovement.getProduct().getId());
        }
        System.out.println(inventory.getQuantity()+" "+ stockMovement.getQuantity());

        if (stockMovement.getType().equalsIgnoreCase("PURCHASE")) {
            inventory.setQuantity(inventory.getQuantity() + stockMovement.getQuantity());
        } else if (stockMovement.getType().equalsIgnoreCase("SALE")) {
            inventory.setQuantity(inventory.getQuantity() - stockMovement.getQuantity());
        }

        inventoryservice.save(inventory);
    }


}

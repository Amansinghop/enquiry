package com.itopiainfotech.inventoryApp.services;

import com.itopiainfotech.inventoryApp.entity.Inventory;
import com.itopiainfotech.inventoryApp.repository.InventoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class Inventoryservice {
    @Autowired
    InventoryRepository inventoryRepository;

    public void save(Inventory inventory){
        inventoryRepository.save(inventory);

    }
    public List<Inventory> findAll(){
        return inventoryRepository.findAll();
    }
    public Inventory findById(Long id){
        return inventoryRepository.findById(id).orElse(null);
    }
    public Inventory findByProductId(Long id){
        return inventoryRepository.findByProductId(id);
    }
    public void deleteById(Long id){
        inventoryRepository.deleteById(id);

    }
    public void deleteByProductId(Long id){
        Inventory inventory = inventoryRepository.findByProductId(id);
        if (inventory != null) {
            inventoryRepository.delete(inventory);
        }
    }

}

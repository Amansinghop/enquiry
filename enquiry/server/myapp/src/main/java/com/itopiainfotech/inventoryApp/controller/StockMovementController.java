package com.itopiainfotech.inventoryApp.controller;

import com.itopiainfotech.inventoryApp.entity.StockMovement;
import com.itopiainfotech.inventoryApp.services.StockMovementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5175")
@RequestMapping("stockmovement")
public class StockMovementController {
    @Autowired
    StockMovementService stockMovementService;
    @GetMapping
    public List<StockMovement> getAll(){
        return stockMovementService.getAll();
    }
    @GetMapping("productid/{id}")
    public List<StockMovement> getByProductId(@PathVariable Long id){
        return stockMovementService.getByProductId(id);
    }
    @PostMapping
    public Boolean save(@RequestBody StockMovement stockMovement){
        stockMovementService.save(stockMovement);
        return true;
    }

}

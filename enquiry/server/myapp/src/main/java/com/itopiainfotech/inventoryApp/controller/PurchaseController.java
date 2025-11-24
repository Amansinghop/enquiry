package com.itopiainfotech.inventoryApp.controller;

import com.itopiainfotech.inventoryApp.entity.PurchaseDTO;
import com.itopiainfotech.inventoryApp.services.PurchaseServise;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@CrossOrigin(origins = "http://localhost:5175")
@RequestMapping("/purchase")
public class PurchaseController {

    @Autowired
    PurchaseServise purchaseServise;

    @PostMapping
    public Boolean  processPurchase(@Valid @RequestBody PurchaseDTO dto){
    purchaseServise.processPurchase(dto);
    return true;
    }
}

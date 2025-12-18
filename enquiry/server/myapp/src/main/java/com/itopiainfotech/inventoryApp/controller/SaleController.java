package com.itopiainfotech.inventoryApp.controller;

import com.itopiainfotech.inventoryApp.entity.SaleDTO;
import com.itopiainfotech.inventoryApp.services.SaleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/sale")
public class SaleController {

    @Autowired
    SaleService saleService;
    @PostMapping
    public Boolean processSale(@Valid @RequestBody SaleDTO dto){
        saleService.processSale(dto);
        return true;
    }
}

package com.itopiainfotech.inventoryApp.services;

import com.itopiainfotech.inventoryApp.entity.PurchaseDTO;
import com.itopiainfotech.inventoryApp.entity.PurchaseItemDTO;
import com.itopiainfotech.inventoryApp.entity.StockMovement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class PurchaseServise {
    @Autowired
    StockMovementService stockMovementService;
    @Autowired
    ProductService productService;
    @Transactional
    public void processPurchase(PurchaseDTO dto){
        for(PurchaseItemDTO item:dto.getItems()){
            StockMovement sm = new StockMovement();
            sm.setProduct(productService.find(item.getProductId()).orElseThrow( ()-> new RuntimeException("Product not found!")));
            sm.setRemark(dto.getRemark());
            sm.setQuantity(item.getQuantity());
            sm.setType("PURCHASE");
            stockMovementService.save(sm);

        }

    }
}

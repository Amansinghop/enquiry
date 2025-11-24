package com.itopiainfotech.inventoryApp.services;

import com.itopiainfotech.inventoryApp.entity.Inventory;
import com.itopiainfotech.inventoryApp.repository.ProductRepository;
import com.itopiainfotech.inventoryApp.entity.Product;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class ProductService{
    @Autowired
    ProductRepository productRepository;
    @Autowired
    Inventoryservice inventoryservice;
    public void saveAll(Product product){

        productRepository.save(product);
        Boolean exists =inventoryservice.findByProductId(product.getId())==null;
        if(exists){

            Inventory inventory = new Inventory() ;
            inventory.setProduct(product);
            inventory.setQuantity(0);
            inventoryservice.save(inventory);
        }
    }

    public List<Product> findAll(){
        return productRepository.findAll();
    }

    public Optional<Product> find(Long id){
        return productRepository.findById(id);
    }
    public void  deletebyid(Long id){
         inventoryservice.deleteByProductId(id);
         productRepository.deleteById(id);

    }

}

package com.itopiainfotech.inventoryApp.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

import javax.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    @OneToMany(mappedBy = "category",cascade = CascadeType.ALL)
    @JsonIgnoreProperties("category")
    private List<Product> products;

    @PrePersist
    public void onCreate(){

        createdAt=LocalDateTime.now();
    }
    @PreUpdate
    public void onUpdate(){
        updatedAt=LocalDateTime.now();
    }

}

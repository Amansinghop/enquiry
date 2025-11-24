package com.itopiainfotech.inventoryApp.repository;

import com.itopiainfotech.inventoryApp.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category,Long> {
}

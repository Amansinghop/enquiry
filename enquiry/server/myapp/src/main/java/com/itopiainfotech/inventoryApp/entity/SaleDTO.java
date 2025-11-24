package com.itopiainfotech.inventoryApp.entity;

import lombok.Data;

import java.util.List;


@Data
public class SaleDTO {
    private List<SaleItemDTO> items;
    private String remark;
}

package com.itopiainfotech.inventoryApp.entity;

import lombok.Data;

import java.util.List;

@Data
public class PurchaseDTO {
    private List<PurchaseItemDTO> items;
    private String remark;

}

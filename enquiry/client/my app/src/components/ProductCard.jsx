import React from "react";
import ProductService from "../service/ProductService";
import "./ProductCard.css";

const ProductCard = ({ product, onProductDeleted, onEditProduct }) => {
  const deleteProduct = async (e, id) => {
    e.preventDefault();

    const isConfirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"? This action cannot be undone.`
    );

    if (!isConfirmed) return;

    try {
      await ProductService.DeleteProduct(id);

      if (onProductDeleted) {
        onProductDeleted(id);
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product. Please try again.");
    }
  };

  const handleEdit = (e, id) => {
    e.preventDefault();
    if (onEditProduct) {
      onEditProduct(id);
    }
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-sku">{product.sku}</span>
        </div>
        <div className="product-actions">
          <button
            className="edit-btn"
            onClick={(e) => handleEdit(e, product.id)}
            title="Edit Product"
          >
            ✏️
          </button>
          <button
            className="delete-btn"
            onClick={(e) => deleteProduct(e, product.id)}
            title="Delete Product"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="product-description">
        {product.description || "No description available"}
      </div>

      <div className="product-stats">
        <div className="stat-item price-item">
          <span className="stat-value">₹{product.unitPrice}</span>
          <span className="stat-label">Unit Price</span>
        </div>

        <div className="stat-item">
          <span className="stat-value">₹{product.costPrice}</span>
          <span className="stat-label">Cost Price</span>
        </div>

        <div className="stat-item">
          <span className="stat-value">{product.reorderLevel}</span>
          <span className="stat-label">Reorder Level</span>
        </div>
      </div>

      <div className="product-footer">
        <span className="product-id">ID: {product.id}</span>
        <span className="product-category">
          {product.category?.name
            ? `🏷️ ${product.category.name}`
            : "No Category"}
        </span>
      </div>
    </div>
  );
};

ProductCard.defaultProps = {
  product: {
    id: 0,
    name: "Default Product",
    sku: "SKU-000",
    description: "Default Description",
    unitPrice: 0,
    costPrice: 0,
    reorderLevel: 0,
    category: null,
  },
};

export default ProductCard;

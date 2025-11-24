import React from "react";
import "./ProductCard.css";
import ProductService from "../service/ProductService";

const ProductCard = ({ product, onProductDeleted }) => {
  const deleteProduct = async (e, id) => {
    e.preventDefault();

    const isConfirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!isConfirmed) return;

    try {
      await ProductService.DeleteProduct(id);

      if (onProductDeleted) {
        onProductDeleted(id);
      }
      alert("Product deleted successfully!");
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product. Please try again.");
    }
  };
  return (
    <>
      <div className="productcard">
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <div className="button-box">
          <button
            className="delete-button"
            onClick={(e) => {
              deleteProduct(e, product.id);
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </>
  );
};

ProductCard.defaultProps = {
  product: {
    name: "Default Name",
    description: "Default Description",
  },
};
export default ProductCard;

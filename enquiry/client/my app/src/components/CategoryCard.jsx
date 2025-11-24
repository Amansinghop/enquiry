import React from "react";
import "./CategoryCard.css";
import CategoryService from "../service/CategoryService";
const CategoryCard = ({ category, onCategoryDeleted }) => {
  const deleteCategory = async (e, id) => {
    e.preventDefault();

    const isConfirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!isConfirmed) return;

    try {
      await CategoryService.DeleteCategory(id);

      if (onCategoryDeleted) {
        onCategoryDeleted(id);
      }
      alert("Category deleted successfully!");
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete product. Please try again.");
    }
  };
  return (
    <>
      <div className="categorycard">
        <div className="category-info">
          <h3> {category.name}</h3>
          <p>{category.description}</p>
        </div>
        <div className="button-box">
          <button
            className="delete-button"
            onClick={(e) => {
              deleteCategory(e, category.id);
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </>
  );
};
CategoryCard.defaultProps = {
  category: {
    name: "Default Name",
    description: "Default Description",
  },
};

export default CategoryCard;

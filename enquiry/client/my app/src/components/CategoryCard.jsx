import React from "react";
import CategoryService from "../service/CategoryService";
import "./CategoryCard.css";

const CategoryCard = ({ category, onCategoryDeleted, onEditCategory }) => {
  const deleteCategory = async (e, id) => {
    e.preventDefault();

    const isConfirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"? This action cannot be undone.`
    );

    if (!isConfirmed) return;

    try {
      await CategoryService.DeleteCategory(id);

      if (onCategoryDeleted) {
        onCategoryDeleted(id);
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete category. Please try again.");
    }
  };

  const handleEdit = (e, id) => {
    e.preventDefault();
    if (onEditCategory) {
      onEditCategory(id);
    }
  };

  return (
    <div className="category-card">
      <div className="category-header">
        <h3 className="category-name">{category.name}</h3>
        <div className="category-actions">
          <button
            className="edit-btn"
            onClick={(e) => handleEdit(e, category.id)}
            title="Edit Category"
          >
            ✏️
          </button>
          <button
            className="delete-btn"
            onClick={(e) => deleteCategory(e, category.id)}
            title="Delete Category"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="category-description">
        {category.description || "No description provided"}
      </div>

      <div className="category-footer">
        <span className="category-id">ID: {category.id}</span>
        <span className="created-date">
          📅 {new Date(category.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

CategoryCard.defaultProps = {
  category: {
    id: 0,
    name: "Default Category",
    description: "Default Description",
    createdAt: new Date().toISOString(),
  },
};

export default CategoryCard;

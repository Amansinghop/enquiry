import React, { useState } from "react";
import CategoryService from "../service/CategoryService";
import { useNavigate } from "react-router-dom";
import "./AddCategory.css";

const AddCategory = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState({
    name: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ show: false, text: "", type: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategory({ ...category, [name]: value });

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!category.name.trim()) {
      newErrors.name = "Category name is required";
    } else if (category.name.length < 2) {
      newErrors.name = "Category name must be at least 2 characters";
    }

    if (category.description && category.description.length > 500) {
      newErrors.description = "Description must be less than 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showMessage = (text, type) => {
    setMessage({ show: true, text, type });
    setTimeout(() => {
      setMessage({ show: false, text: "", type: "" });
    }, 5000);
  };

  const saveCategory = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showMessage("Please fix the errors in the form", "error");
      return;
    }

    setLoading(true);
    try {
      await CategoryService.saveCategory(category);
      showMessage("✅ Category created successfully!", "success");

      // Navigate back to categories after a short delay
      setTimeout(() => {
        navigate("/categories");
      }, 1500);
    } catch (error) {
      console.error("Error saving category:", error);
      showMessage("Failed to save category. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = (e) => {
    e.preventDefault();
    setCategory({
      name: "",
      description: "",
    });
    setErrors({});
    setMessage({ show: false, text: "", type: "" });
  };

  const cancelForm = () => {
    if (category.name || category.description) {
      const confirmLeave = window.confirm(
        "You have unsaved changes. Are you sure you want to leave?"
      );
      if (!confirmLeave) return;
    }
    navigate("/categories");
  };

  return (
    <div className="add-category-page">
      {/* Header */}
      <div className="form-header">
        <div className="header-content">
          <h1 className="page-title">
            <span className="title-icon">🏷️</span>
            Add New Category
          </h1>
          <p className="page-subtitle">
            Create a new product category for your inventory
          </p>
        </div>

        <div className="header-actions">
          <button
            className="action-btn back"
            onClick={cancelForm}
            disabled={loading}
          >
            <span className="btn-icon">←</span>
            Back to Categories
          </button>
        </div>
      </div>

      {/* Message Alert */}
      {message.show && (
        <div className={`message-alert ${message.type}`}>{message.text}</div>
      )}

      {/* Form Container */}
      <div className="form-container">
        <div className="form-card">
          <div className="form-header-bar">
            <h3>
              <span className="form-icon">📝</span>
              Category Details
            </h3>
            <div className="form-stats">
              <span className="stat">
                <span className="stat-value">{category.name.length}</span>
                <span className="stat-label">/ 50 chars</span>
              </span>
            </div>
          </div>

          <form className="category-form" onSubmit={saveCategory}>
            {/* Category Name Field */}
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🏷️</span>
                Category Name
                <span className="required">*</span>
              </label>
              <div className="input-container">
                <input
                  className={`form-input ${errors.name ? "error" : ""}`}
                  name="name"
                  value={category.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g., Electronics, Clothing, Furniture"
                  maxLength="50"
                  disabled={loading}
                />
                <div className="input-helper">
                  {errors.name ? (
                    <span className="error-message">{errors.name}</span>
                  ) : (
                    <span className="helper-text">
                      Enter a descriptive name for the category
                    </span>
                  )}
                  <span className="char-count">{category.name.length}/50</span>
                </div>
              </div>
            </div>

            {/* Category Description Field */}
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">📋</span>
                Description
                <span className="optional">(optional)</span>
              </label>
              <div className="input-container">
                <textarea
                  className={`form-textarea ${
                    errors.description ? "error" : ""
                  }`}
                  name="description"
                  value={category.description}
                  onChange={handleChange}
                  placeholder="Describe the category and what products it should contain..."
                  rows="4"
                  maxLength="500"
                  disabled={loading}
                />
                <div className="input-helper">
                  {errors.description ? (
                    <span className="error-message">{errors.description}</span>
                  ) : (
                    <span className="helper-text">
                      Optional: Add details about this category
                    </span>
                  )}
                  <span className="char-count">
                    {category.description.length}/500
                  </span>
                </div>
              </div>
            </div>

            {/* Form Preview */}
            <div className="form-preview">
              <h4>Preview</h4>
              <div className="preview-card">
                <div className="preview-header">
                  <span className="preview-name">
                    {category.name || "Category Name"}
                  </span>
                  <span className="preview-badge">New</span>
                </div>
                <div className="preview-description">
                  {category.description || "No description provided"}
                </div>
                <div className="preview-footer">
                  <span className="preview-id">ID: Will be assigned</span>
                  <span className="preview-date">Today</span>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={resetForm}
                disabled={loading}
              >
                <span className="btn-icon">🗑️</span>
                Reset Form
              </button>

              <button
                type="button"
                className="btn-cancel"
                onClick={cancelForm}
                disabled={loading}
              >
                <span className="btn-icon">✕</span>
                Cancel
              </button>

              <button
                type="submit"
                className="btn-primary"
                disabled={loading || !category.name.trim()}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <span className="btn-icon">✅</span>
                    Save Category
                  </>
                )}
              </button>
            </div>

            {/* Form Tips */}
            <div className="form-tips">
              <h4>💡 Tips for creating categories:</h4>
              <ul>
                <li>
                  Use clear, descriptive names (e.g., "Electronics" instead of
                  "Stuff")
                </li>
                <li>Keep category names under 50 characters</li>
                <li>Use consistent naming conventions across categories</li>
                <li>
                  Consider your product organization before creating categories
                </li>
                <li>Categories can be edited later if needed</li>
              </ul>
            </div>
          </form>
        </div>

        {/* Sidebar with Guidance */}
        <div className="form-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-header">
              <h3>
                <span className="sidebar-icon">📚</span>
                Category Guidelines
              </h3>
            </div>

            <div className="sidebar-content">
              <div className="guideline-item">
                <div className="guideline-icon">🎯</div>
                <div className="guideline-content">
                  <h4>Purpose</h4>
                  <p>
                    Categories help organize products for better inventory
                    management.
                  </p>
                </div>
              </div>

              <div className="guideline-item">
                <div className="guideline-icon">🏗️</div>
                <div className="guideline-content">
                  <h4>Structure</h4>
                  <p>
                    Create broad categories first, then add sub-categories if
                    needed.
                  </p>
                </div>
              </div>

              <div className="guideline-item">
                <div className="guideline-icon">🔗</div>
                <div className="guideline-content">
                  <h4>Products</h4>
                  <p>Each product can be assigned to one category only.</p>
                </div>
              </div>

              <div className="guideline-item">
                <div className="guideline-icon">⚙️</div>
                <div className="guideline-content">
                  <h4>Editing</h4>
                  <p>
                    Categories can be edited or deleted later from the
                    Categories page.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <div className="sidebar-header">
              <h3>
                <span className="sidebar-icon">📊</span>
                Quick Stats
              </h3>
            </div>

            <div className="sidebar-stats">
              <div className="stat-item">
                <span className="stat-value">{category.name.length}</span>
                <span className="stat-label">Name Length</span>
              </div>

              <div className="stat-item">
                <span className="stat-value">
                  {category.description.length}
                </span>
                <span className="stat-label">Description Length</span>
              </div>

              <div className="stat-item">
                <span className="stat-value">
                  {category.name && category.description
                    ? "Complete"
                    : "Incomplete"}
                </span>
                <span className="stat-label">Form Status</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCategory;

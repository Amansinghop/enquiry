import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductService from "../service/ProductService";
import CategoryService from "../service/CategoryService";
import "./AddProduct.css";

const AddProduct = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState({
    name: "",
    description: "",
    sku: "",
    unitPrice: "",
    costPrice: "",
    reorderLevel: "",
    category: { id: "" },
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ show: false, text: "", type: "" });

  const fetchCategories = async () => {
    try {
      const response = await CategoryService.GetCategories();
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      showMessage("Failed to load categories", "error");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "categoryId") {
      const categoryId = value === "" ? "" : value;
      setProduct({
        ...product,
        category: { id: categoryId },
      });
    } else {
      setProduct({ ...product, [name]: value });
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!product.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!product.sku.trim()) {
      newErrors.sku = "SKU is required";
    }

    if (!product.unitPrice || product.unitPrice <= 0) {
      newErrors.unitPrice = "Unit price must be greater than 0";
    }

    if (!product.costPrice || product.costPrice <= 0) {
      newErrors.costPrice = "Cost price must be greater than 0";
    }

    if (
      product.unitPrice &&
      product.costPrice &&
      parseFloat(product.unitPrice) < parseFloat(product.costPrice)
    ) {
      newErrors.unitPrice = "Unit price should be higher than cost price";
    }

    if (!product.reorderLevel || product.reorderLevel < 0) {
      newErrors.reorderLevel = "Reorder level must be 0 or greater";
    }

    if (!product.category.id) {
      newErrors.categoryId = "Please select a category";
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

  const saveProduct = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showMessage("Please fix the errors in the form", "error");
      return;
    }

    setLoading(true);
    try {
      const productToSave = {
        ...product,
        unitPrice: parseFloat(product.unitPrice),
        costPrice: parseFloat(product.costPrice),
        reorderLevel: parseInt(product.reorderLevel),
        category: { id: parseInt(product.category.id) },
      };

      await ProductService.SaveProduct(productToSave);
      showMessage("✅ Product created successfully!", "success");

      // Navigate back after a short delay
      setTimeout(() => {
        navigate("/products");
      }, 1500);
    } catch (error) {
      console.error("Error saving product:", error);
      showMessage("Failed to save product. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = (e) => {
    e.preventDefault();
    setProduct({
      name: "",
      description: "",
      sku: "",
      unitPrice: "",
      costPrice: "",
      reorderLevel: "",
      category: { id: "" },
    });
    setErrors({});
    setMessage({ show: false, text: "", type: "" });
  };

  const cancelForm = () => {
    if (product.name || product.sku || product.description) {
      const confirmLeave = window.confirm(
        "You have unsaved changes. Are you sure you want to leave?"
      );
      if (!confirmLeave) return;
    }
    navigate("/products");
  };

  return (
    <div className="add-product-page">
      {/* Header */}
      <div className="form-header">
        <div className="header-content">
          <h1 className="page-title">
            <span className="title-icon">🛍️</span>
            Add New Product
          </h1>
          <p className="page-subtitle">Add a new product to your inventory</p>
        </div>

        <div className="header-actions">
          <button
            className="action-btn back"
            onClick={cancelForm}
            disabled={loading}
          >
            <span className="btn-icon">←</span>
            Back to Products
          </button>
        </div>
      </div>

      {/* Message Alert */}
      {message.show && (
        <div className={`message-alert ${message.type}`}>{message.text}</div>
      )}

      {/* Form Container */}
      <div className="form-container">
        <form className="product-form" onSubmit={saveProduct}>
          <div className="form-section">
            <h3>Basic Information</h3>

            <div className="form-group">
              <label className="form-label">Product Name *</label>
              <input
                className={`form-input ${errors.name ? "error" : ""}`}
                name="name"
                value={product.name}
                onChange={handleChange}
                type="text"
                placeholder="Enter product name"
                disabled={loading}
              />
              {errors.name && (
                <span className="error-message">{errors.name}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">SKU *</label>
                <input
                  className={`form-input ${errors.sku ? "error" : ""}`}
                  name="sku"
                  value={product.sku}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g., PROD-001"
                  disabled={loading}
                />
                {errors.sku && (
                  <span className="error-message">{errors.sku}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className={`form-select ${errors.categoryId ? "error" : ""}`}
                  name="categoryId"
                  value={product.category.id || ""}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {errors.categoryId && (
                  <span className="error-message">{errors.categoryId}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                name="description"
                value={product.description}
                onChange={handleChange}
                placeholder="Enter product description"
                rows="3"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Pricing Information</h3>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Unit Price (₹) *</label>
                <input
                  className={`form-input ${errors.unitPrice ? "error" : ""}`}
                  name="unitPrice"
                  value={product.unitPrice}
                  onChange={handleChange}
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  disabled={loading}
                />
                {errors.unitPrice && (
                  <span className="error-message">{errors.unitPrice}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Cost Price (₹) *</label>
                <input
                  className={`form-input ${errors.costPrice ? "error" : ""}`}
                  name="costPrice"
                  value={product.costPrice}
                  onChange={handleChange}
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  disabled={loading}
                />
                {errors.costPrice && (
                  <span className="error-message">{errors.costPrice}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Reorder Level *</label>
              <input
                className={`form-input ${errors.reorderLevel ? "error" : ""}`}
                name="reorderLevel"
                value={product.reorderLevel}
                onChange={handleChange}
                type="number"
                min="0"
                placeholder="Minimum stock level"
                disabled={loading}
              />
              {errors.reorderLevel && (
                <span className="error-message">{errors.reorderLevel}</span>
              )}
              <span className="helper-text">
                Alert when stock falls below this level
              </span>
            </div>
          </div>

          {/* Summary Card */}
          <div className="summary-card">
            <h4>Product Summary</h4>
            <div className="summary-content">
              <div className="summary-item">
                <span>Name:</span>
                <strong>{product.name || "Not specified"}</strong>
              </div>
              <div className="summary-item">
                <span>SKU:</span>
                <strong>{product.sku || "Not specified"}</strong>
              </div>
              <div className="summary-item">
                <span>Category:</span>
                <strong>
                  {product.category.id
                    ? categories.find(
                        (c) => c.id === parseInt(product.category.id)
                      )?.name || "Unknown"
                    : "Not selected"}
                </strong>
              </div>
              <div className="summary-item">
                <span>Unit Price:</span>
                <strong>₹{product.unitPrice || "0.00"}</strong>
              </div>
              <div className="summary-item">
                <span>Cost Price:</span>
                <strong>₹{product.costPrice || "0.00"}</strong>
              </div>
              <div className="summary-item">
                <span>Reorder Level:</span>
                <strong>{product.reorderLevel || "0"}</strong>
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
              Reset Form
            </button>

            <button
              type="button"
              className="btn-cancel"
              onClick={cancelForm}
              disabled={loading}
            >
              Cancel
            </button>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;

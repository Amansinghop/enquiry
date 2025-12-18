import React, { useState, useEffect } from "react";
import CategoryCard from "../components/CategoryCard";
import CategoryService from "../service/CategoryService";
import { useNavigate } from "react-router-dom";
import "./Categories.css";

const Categories = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState({ show: false, text: "", type: "" });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await CategoryService.GetCategories();
      setCategories(response.data);
      showMessage("Categories loaded successfully", "success");
    } catch (error) {
      console.error("Error fetching categories:", error);
      showMessage("Failed to load categories", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryDeleted = (deletedCategoryId) => {
    setCategories((prevCategories) =>
      prevCategories.filter((category) => category.id !== deletedCategoryId)
    );
    showMessage("Category deleted successfully", "success");
  };

  const showMessage = (text, type) => {
    setMessage({ show: true, text, type });
    setTimeout(() => {
      setMessage({ show: false, text: "", type: "" });
    }, 3000);
  };

  const handleAddCategory = () => {
    navigate("/addcategory");
  };

  const handleEditCategory = (categoryId) => {
    // You can implement edit functionality here
    console.log("Edit category:", categoryId);
    // navigate(`/editcategory/${categoryId}`);
  };

  // Filter categories based on search
  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(search.toLowerCase()) ||
      category.description.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="categories-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading categories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="categories-page">
      {/* Header */}
      <div className="categories-header">
        <div className="header-content">
          <h1 className="page-title">
            <span className="title-icon">🏷️</span>
            Categories
          </h1>
          <p className="page-subtitle">Manage your product categories</p>
        </div>

        <div className="header-actions">
          <button className="action-btn add" onClick={handleAddCategory}>
            <span className="btn-icon">+</span>
            Add Category
          </button>
          <button className="action-btn refresh" onClick={fetchCategories}>
            <span className="btn-icon">🔄</span>
            Refresh
          </button>
        </div>
      </div>

      {/* Message Alert */}
      {message.show && (
        <div className={`message-alert ${message.type}`}>{message.text}</div>
      )}

      {/* Stats Card */}
      <div className="stats-card">
        <div className="stat-item">
          <div className="stat-icon">
            <span className="icon">📂</span>
          </div>
          <div className="stat-content">
            <h3>Total Categories</h3>
            <p className="stat-value">{categories.length}</p>
            <p className="stat-label">Product categories</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon">
            <span className="icon">📊</span>
          </div>
          <div className="stat-content">
            <h3>Filtered</h3>
            <p className="stat-value">{filteredCategories.length}</p>
            <p className="stat-label">Showing results</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="categories-controls">
        <div className="search-box">
          <div className="search-icon">🔍</div>
          <input
            type="text"
            placeholder="Search categories by name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="sort-controls">
          <span className="sort-label">Sort by:</span>
          <select className="sort-select" defaultValue="name">
            <option value="name">Name (A-Z)</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="categories-container">
        <div className="categories-header-bar">
          <h3>All Categories ({filteredCategories.length})</h3>
          <div className="view-options">
            <button className="view-btn active" title="Grid View">
              ◼◼
            </button>
            <button className="view-btn" title="List View">
              ≡
            </button>
          </div>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>
              {search
                ? `No categories found for "${search}"`
                : "No categories found"}
            </p>
            {search ? (
              <button className="clear-btn" onClick={() => setSearch("")}>
                Clear Search
              </button>
            ) : (
              <button className="add-btn" onClick={handleAddCategory}>
                + Add Your First Category
              </button>
            )}
          </div>
        ) : (
          <div className="categories-grid">
            {filteredCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onCategoryDeleted={handleCategoryDeleted}
                onEditCategory={handleEditCategory}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-card" onClick={handleAddCategory}>
            <div className="action-icon">+</div>
            <div className="action-content">
              <h4>Add Category</h4>
              <p>Create a new product category</p>
            </div>
          </button>

          <button className="action-card">
            <div className="action-icon">📊</div>
            <div className="action-content">
              <h4>View Reports</h4>
              <p>See category analytics</p>
            </div>
          </button>

          <button className="action-card">
            <div className="action-icon">📋</div>
            <div className="action-content">
              <h4>Export Data</h4>
              <p>Download category list</p>
            </div>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="categories-footer">
        <div className="footer-content">
          <div className="update-info">
            <span className="update-icon">🕒</span>
            <span className="update-text">
              Last updated:{" "}
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="footer-stats">
            <span className="stat">
              Showing {filteredCategories.length} of {categories.length}{" "}
              categories
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;

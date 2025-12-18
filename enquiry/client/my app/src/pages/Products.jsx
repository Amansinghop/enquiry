import React, { useState, useEffect } from "react";
import ProductService from "../service/ProductService";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
import "./Products.css";

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all, low, out, expensive, cheap
  const [message, setMessage] = useState({ show: false, text: "", type: "" });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await ProductService.GetProduct();
      setProducts(response.data);
      showMessage("Products loaded successfully", "success");
    } catch (error) {
      console.error("Error fetching products:", error);
      showMessage("Failed to load products", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleProductDeleted = (deletedProductId) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== deletedProductId)
    );
    showMessage("Product deleted successfully", "success");
  };

  const handleEditProduct = (productId) => {
    // You can implement edit functionality here
    console.log("Edit product:", productId);
    // navigate(`/editproduct/${productId}`);
  };

  const showMessage = (text, type) => {
    setMessage({ show: true, text, type });
    setTimeout(() => {
      setMessage({ show: false, text: "", type: "" });
    }, 3000);
  };

  const handleAddProduct = () => {
    navigate("/addproduct");
  };

  // Filter products based on search and filter
  const filteredProducts = products.filter((product) => {
    // Apply search filter
    const matchesSearch =
      !search ||
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase());

    // Apply status filter
    let matchesFilter = true;
    switch (filter) {
      case "low":
        matchesFilter = product.reorderLevel && product.reorderLevel >= 5; // Assuming low stock
        break;
      case "expensive":
        matchesFilter = product.unitPrice > 50000; // Assuming expensive threshold
        break;
      case "cheap":
        matchesFilter = product.unitPrice < 10000; // Assuming cheap threshold
        break;
      default:
        matchesFilter = true;
    }

    return matchesSearch && matchesFilter;
  });

  // Calculate statistics
  const stats = {
    totalProducts: products.length,
    filteredProducts: filteredProducts.length,
    totalValue: products.reduce(
      (sum, product) => sum + (product.unitPrice || 0),
      0
    ),
    avgPrice:
      products.length > 0
        ? Math.round(
            products.reduce(
              (sum, product) => sum + (product.unitPrice || 0),
              0
            ) / products.length
          )
        : 0,
  };

  if (loading) {
    return (
      <div className="products-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      {/* Header */}
      <div className="products-header">
        <div className="header-content">
          <h1 className="page-title">
            <span className="title-icon">🛍️</span>
            Products
          </h1>
          <p className="page-subtitle">Manage your product inventory</p>
        </div>

        <div className="header-actions">
          <button className="action-btn add" onClick={handleAddProduct}>
            <span className="btn-icon">+</span>
            Add Product
          </button>
          <button className="action-btn refresh" onClick={fetchProducts}>
            <span className="btn-icon">🔄</span>
            Refresh
          </button>
        </div>
      </div>

      {/* Message Alert */}
      {message.show && (
        <div className={`message-alert ${message.type}`}>{message.text}</div>
      )}

      {/* Statistics Cards */}
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">📦</span>
          </div>
          <div className="stat-content">
            <h3>Total Products</h3>
            <p className="stat-value">{stats.totalProducts}</p>
            <p className="stat-label">Items in inventory</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">📊</span>
          </div>
          <div className="stat-content">
            <h3>Filtered</h3>
            <p className="stat-value">{stats.filteredProducts}</p>
            <p className="stat-label">Showing results</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">💰</span>
          </div>
          <div className="stat-content">
            <h3>Total Value</h3>
            <p className="stat-value">₹{stats.totalValue}</p>
            <p className="stat-label">Inventory worth</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">📈</span>
          </div>
          <div className="stat-content">
            <h3>Avg. Price</h3>
            <p className="stat-value">₹{stats.avgPrice}</p>
            <p className="stat-label">Per product</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="products-controls">
        <div className="search-box">
          <div className="search-icon">🔍</div>
          <input
            type="text"
            placeholder="Search products by name, SKU, or description..."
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

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Products
          </button>
          <button
            className={`filter-tab ${filter === "low" ? "active" : ""}`}
            onClick={() => setFilter("low")}
          >
            Low Stock
          </button>
          <button
            className={`filter-tab ${filter === "expensive" ? "active" : ""}`}
            onClick={() => setFilter("expensive")}
          >
            Premium
          </button>
          <button
            className={`filter-tab ${filter === "cheap" ? "active" : ""}`}
            onClick={() => setFilter("cheap")}
          >
            Budget
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="products-container">
        <div className="products-header-bar">
          <h3>All Products ({filteredProducts.length})</h3>
          <div className="sort-controls">
            <span className="sort-label">Sort by:</span>
            <select className="sort-select" defaultValue="name">
              <option value="name">Name (A-Z)</option>
              <option value="price-high">Price (High to Low)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <p>
              {search
                ? `No products found for "${search}"`
                : "No products found"}
            </p>
            {search ? (
              <button className="clear-btn" onClick={() => setSearch("")}>
                Clear Search
              </button>
            ) : (
              <button className="add-btn" onClick={handleAddProduct}>
                + Add Your First Product
              </button>
            )}
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductDeleted={handleProductDeleted}
                onEditProduct={handleEditProduct}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick Insights */}
      <div className="quick-insights">
        <h3>📊 Quick Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">💰</div>
            <div className="insight-content">
              <h4>Most Expensive</h4>
              <p className="insight-value">
                {products.length > 0
                  ? `₹${Math.max(...products.map((p) => p.unitPrice || 0))}`
                  : "N/A"}
              </p>
              <p className="insight-label">Highest priced product</p>
            </div>
          </div>

          <div className="insight-card">
            <div className="insight-icon">📉</div>
            <div className="insight-content">
              <h4>Least Expensive</h4>
              <p className="insight-value">
                {products.length > 0
                  ? `₹${Math.min(...products.map((p) => p.unitPrice || 0))}`
                  : "N/A"}
              </p>
              <p className="insight-label">Lowest priced product</p>
            </div>
          </div>

          <div className="insight-card">
            <div className="insight-icon">🏷️</div>
            <div className="insight-content">
              <h4>Categories</h4>
              <p className="insight-value">
                {[...new Set(products.map((p) => p.category?.name))].length}
              </p>
              <p className="insight-label">Unique categories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="products-footer">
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
              Showing {filteredProducts.length} of {products.length} products
              {search && ` for "${search}"`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;

import React, { useState, useEffect } from "react";
import InventoryService from "../service/InventoryService";
import ProductService from "../service/ProductService";
import "./Stock.css";

const Stock = () => {
  const [inventory, setInventory] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all, low, out, good
  const [message, setMessage] = useState({ show: false, text: "", type: "" });

  useEffect(() => {
    fetchStockData();
  }, []);

  const fetchStockData = async () => {
    try {
      setLoading(true);

      // Fetch inventory and products in parallel
      const [inventoryRes, productsRes] = await Promise.all([
        InventoryService.getInventory(),
        ProductService.GetProduct(),
      ]);

      // Combine inventory with product details
      const enrichedInventory = inventoryRes.data.map((item) => {
        const product = productsRes.data.find((p) => p.id === item.product?.id);
        const isLowStock = product && item.quantity <= product.reorderLevel;
        const isOutOfStock = item.quantity === 0;

        return {
          ...item,
          productName: product?.name || "Unknown Product",
          productSku: product?.sku || "N/A",
          productPrice: product?.unitPrice || 0,
          reorderLevel: product?.reorderLevel || 0,
          isLowStock,
          isOutOfStock,
          status: isOutOfStock ? "out" : isLowStock ? "low" : "good",
        };
      });

      setInventory(enrichedInventory);
      setProducts(productsRes.data);
      showMessage("Stock data loaded successfully", "success");
    } catch (error) {
      console.error("Error fetching stock data:", error);
      showMessage("Failed to load stock data", "error");
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async (itemId, currentQuantity) => {
    const newQuantity = prompt("Enter new quantity:", currentQuantity);

    if (newQuantity === null || newQuantity === "") return;

    const quantity = parseInt(newQuantity);
    if (isNaN(quantity) || quantity < 0) {
      showMessage("Please enter a valid positive number", "error");
      return;
    }

    try {
      await InventoryService.updateInventory(itemId, { quantity });
      showMessage("Stock updated successfully!", "success");
      fetchStockData(); // Refresh data
    } catch (error) {
      console.error("Error updating stock:", error);
      showMessage("Failed to update stock", "error");
    }
  };

  const addStockItem = async () => {
    const productId = prompt("Enter product ID to add stock:");
    const quantity = prompt("Enter quantity:");

    if (!productId || !quantity) return;

    try {
      await InventoryService.createInventory({
        product: { id: parseInt(productId) },
        quantity: parseInt(quantity),
      });
      showMessage("Stock item added successfully!", "success");
      fetchStockData();
    } catch (error) {
      console.error("Error adding stock item:", error);
      showMessage("Failed to add stock item", "error");
    }
  };

  const showMessage = (text, type) => {
    setMessage({ show: true, text, type });
    setTimeout(() => {
      setMessage({ show: false, text: "", type: "" });
    }, 3000);
  };

  // Filter inventory based on search and filter
  const filteredInventory = inventory.filter((item) => {
    // Apply status filter
    if (filter === "low" && !item.isLowStock) return false;
    if (filter === "out" && !item.isOutOfStock) return false;
    if (filter === "good" && (item.isLowStock || item.isOutOfStock))
      return false;

    // Apply search filter
    if (
      search &&
      !item.productName.toLowerCase().includes(search.toLowerCase()) &&
      !item.productSku.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  // Calculate statistics
  const stats = {
    totalItems: inventory.length,
    totalQuantity: inventory.reduce((sum, item) => sum + item.quantity, 0),
    lowStockCount: inventory.filter(
      (item) => item.isLowStock && !item.isOutOfStock
    ).length,
    outOfStockCount: inventory.filter((item) => item.isOutOfStock).length,
    totalValue: inventory.reduce(
      (sum, item) => sum + item.productPrice * item.quantity,
      0
    ),
  };

  if (loading) {
    return (
      <div className="stock-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading stock data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="stock-page">
      {/* Header */}
      <div className="stock-header">
        <div className="header-content">
          <h1 className="page-title">
            <span className="title-icon">📦</span>
            Stock Management
          </h1>
          <p className="page-subtitle">
            Monitor and manage your inventory levels
          </p>
        </div>

        <div className="header-actions">
          <button className="action-btn add" onClick={addStockItem}>
            <span className="btn-icon">+</span>
            Add Stock
          </button>
          <button className="action-btn refresh" onClick={fetchStockData}>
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
            <h3>Total Items</h3>
            <p className="stat-value">{stats.totalItems}</p>
            <p className="stat-label">Products in stock</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">📊</span>
          </div>
          <div className="stat-content">
            <h3>Total Quantity</h3>
            <p className="stat-value">{stats.totalQuantity}</p>
            <p className="stat-label">Units available</p>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            <span className="icon">⚠️</span>
          </div>
          <div className="stat-content">
            <h3>Low Stock</h3>
            <p className="stat-value">{stats.lowStockCount}</p>
            <p className="stat-label">Need attention</p>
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
      </div>

      {/* Filters and Search */}
      <div className="stock-controls">
        <div className="search-box">
          <div className="search-icon">🔍</div>
          <input
            type="text"
            placeholder="Search products by name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Items
          </button>
          <button
            className={`filter-tab ${filter === "low" ? "active" : ""}`}
            onClick={() => setFilter("low")}
          >
            Low Stock ({stats.lowStockCount})
          </button>
          <button
            className={`filter-tab ${filter === "out" ? "active" : ""}`}
            onClick={() => setFilter("out")}
          >
            Out of Stock ({stats.outOfStockCount})
          </button>
          <button
            className={`filter-tab ${filter === "good" ? "active" : ""}`}
            onClick={() => setFilter("good")}
          >
            In Stock (
            {stats.totalItems - stats.lowStockCount - stats.outOfStockCount})
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="stock-table-container">
        <div className="table-header">
          <h3>Inventory Items ({filteredInventory.length})</h3>
          <div className="table-actions">
            <button className="export-btn" onClick={() => window.print()}>
              📄 Export
            </button>
          </div>
        </div>

        {filteredInventory.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No stock items found</p>
            <button className="add-btn" onClick={addStockItem}>
              + Add Stock Item
            </button>
          </div>
        ) : (
          <div className="stock-table">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Current Stock</th>
                  <th>Reorder Level</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((item) => (
                  <tr key={item.id} className={`status-${item.status}`}>
                    <td>
                      <div className="product-cell">
                        <div className="product-name">{item.productName}</div>
                        {item.productPrice > 0 && (
                          <div className="product-price">
                            ₹{item.productPrice}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className="sku-badge">{item.productSku}</span>
                    </td>
                    <td>
                      <div className="quantity-cell">
                        <span className="quantity-value">{item.quantity}</span>
                        <span className="quantity-unit">units</span>
                      </div>
                    </td>
                    <td>
                      <div className="reorder-cell">
                        {item.reorderLevel}
                        {item.isLowStock && (
                          <span className="reorder-alert">❗</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${item.status}`}>
                        {item.status === "out"
                          ? "Out of Stock"
                          : item.status === "low"
                          ? "Low Stock"
                          : "In Stock"}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="action-btn update"
                          onClick={() => updateStock(item.id, item.quantity)}
                          title="Update Stock"
                        >
                          ✏️ Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Stock Alerts Section */}
      {(stats.lowStockCount > 0 || stats.outOfStockCount > 0) && (
        <div className="stock-alerts">
          <div className="alerts-header">
            <h3>
              <span className="alert-icon">⚠️</span>
              Stock Alerts
            </h3>
            <span className="alerts-count">
              {stats.lowStockCount + stats.outOfStockCount} items need attention
            </span>
          </div>

          <div className="alerts-content">
            {stats.outOfStockCount > 0 && (
              <div className="alert-section out">
                <h4>Out of Stock ({stats.outOfStockCount})</h4>
                <div className="alert-items">
                  {inventory
                    .filter((item) => item.isOutOfStock)
                    .slice(0, 3)
                    .map((item) => (
                      <div key={item.id} className="alert-item">
                        <span>{item.productName}</span>
                        <span className="alert-status">0 units</span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {stats.lowStockCount > 0 && (
              <div className="alert-section low">
                <h4>Low Stock ({stats.lowStockCount})</h4>
                <div className="alert-items">
                  {inventory
                    .filter((item) => item.isLowStock && !item.isOutOfStock)
                    .slice(0, 3)
                    .map((item) => (
                      <div key={item.id} className="alert-item">
                        <span>{item.productName}</span>
                        <span className="alert-status">
                          {item.quantity} / {item.reorderLevel}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="stock-footer">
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
              Showing {filteredInventory.length} of {inventory.length} items
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stock;

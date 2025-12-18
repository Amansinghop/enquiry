import React, { useEffect, useState } from "react";
import ReportsService from "../service/ReportsService";
import ProductService from "../service/ProductService";
import CategoryService from "../service/CategoryService";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard({ section }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    inventorySummary: null,
    totalProducts: 0,
    totalCategories: 0,
    totalValue: 0,
    lowStockItems: [],
  });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch all data in parallel
      const [reportsRes, productsRes, categoriesRes] = await Promise.all([
        ReportsService.getInentorySummery(),
        ProductService.GetProduct(),
        CategoryService.GetCategories(),
      ]);

      // Calculate total value (assuming average price of 100 per item)
      const totalValue = reportsRes.data?.totalQuantity * 100 || 0;

      setDashboardData({
        inventorySummary: reportsRes.data,
        totalProducts: productsRes.data.length,
        totalCategories: categoriesRes.data.length,
        totalValue: totalValue,
        lowStockItems: reportsRes.data?.lowStockItems || [],
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCardClick = (type) => {
    switch (type) {
      case "products":
        navigate("/products");
        break;
      case "categories":
        navigate("/categories");
        break;
      case "stock":
        navigate("/stock");
        break;
      case "sales":
        navigate("/sales");
        break;
      case "reports":
        navigate("/reports");
        break;
      default:
        break;
    }
  };

  const handleRefresh = () => {
    fetchDashboardData();
  };

  if (loading) {
    return (
      <main className="dashboard">
        <div className="dashboard-header">
          <h1 className="page-title">Dashboard Overview</h1>
          <button className="refresh-btn" onClick={handleRefresh}>
            🔄
          </button>
        </div>
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading dashboard data...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">
            Welcome to your inventory management system
          </p>
        </div>
        <div className="header-actions">
          <button className="action-btn refresh" onClick={handleRefresh}>
            <span className="btn-icon">🔄</span>
            Refresh
          </button>
          <button className="action-btn export" onClick={() => window.print()}>
            <span className="btn-icon">📄</span>
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <section className="stats-grid">
        <div className="stat-card" onClick={() => handleCardClick("products")}>
          <div className="stat-icon">
            <span className="icon">📦</span>
          </div>
          <div className="stat-content">
            <h3>Total Products</h3>
            <p className="stat-value">{dashboardData.totalProducts}</p>
            <p className="stat-label">Items in inventory</p>
          </div>
        </div>

        <div
          className="stat-card"
          onClick={() => handleCardClick("categories")}
        >
          <div className="stat-icon">
            <span className="icon">🏷️</span>
          </div>
          <div className="stat-content">
            <h3>Categories</h3>
            <p className="stat-value">{dashboardData.totalCategories}</p>
            <p className="stat-label">Product categories</p>
          </div>
        </div>

        <div className="stat-card" onClick={() => handleCardClick("stock")}>
          <div className="stat-icon">
            <span className="icon">📊</span>
          </div>
          <div className="stat-content">
            <h3>Total Stock</h3>
            <p className="stat-value">
              {dashboardData.inventorySummary?.totalQuantity || 0}
            </p>
            <p className="stat-label">Units available</p>
          </div>
        </div>

        <div
          className="stat-card warning"
          onClick={() => handleCardClick("stock")}
        >
          <div className="stat-icon">
            <span className="icon">⚠️</span>
          </div>
          <div className="stat-content">
            <h3>Low Stock</h3>
            <p className="stat-value">{dashboardData.lowStockItems.length}</p>
            <p className="stat-label">Need attention</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="dashboard-content">
        {/* Left Column - Alerts & Activities */}
        <div className="content-column">
          {/* Low Stock Alerts */}
          <div className="info-card alert-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">⚠️</span>
                Low Stock Alerts
              </h3>
              <span className="badge">
                {dashboardData.lowStockItems.length}
              </span>
            </div>

            <div className="card-body">
              {dashboardData.lowStockItems.length > 0 ? (
                <div className="alert-list">
                  {dashboardData.lowStockItems
                    .slice(0, 5)
                    .map((item, index) => (
                      <div key={index} className="alert-item">
                        <div className="alert-info">
                          <strong>{item.productName}</strong>
                          <span>Stock: {item.quantity}</span>
                          <span className="alert-note">
                            Reorder at: {item.reorderLevel}
                          </span>
                        </div>
                        <button
                          className="action-btn small"
                          onClick={() => navigate("/stock")}
                        >
                          Restock
                        </button>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>✅ All items are well stocked</p>
                </div>
              )}

              {dashboardData.lowStockItems.length > 5 && (
                <div className="card-footer">
                  <button
                    className="view-all-btn"
                    onClick={() => navigate("/reports")}
                  >
                    View all {dashboardData.lowStockItems.length} items →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="info-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">📈</span>
                Recent Activity
              </h3>
            </div>

            <div className="card-body">
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon">➕</div>
                  <div className="activity-info">
                    <p>
                      <strong>System Updated</strong>
                    </p>
                    <p className="activity-time">Just now</p>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">📦</div>
                  <div className="activity-info">
                    <p>
                      <strong>Products Loaded</strong>
                    </p>
                    <p className="activity-time">
                      {dashboardData.totalProducts} items
                    </p>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">🏷️</div>
                  <div className="activity-info">
                    <p>
                      <strong>Categories Loaded</strong>
                    </p>
                    <p className="activity-time">
                      {dashboardData.totalCategories} categories
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Quick Actions & Stats */}
        <div className="content-column">
          {/* Quick Actions */}
          <div className="info-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">⚡</span>
                Quick Actions
              </h3>
            </div>

            <div className="card-body">
              <div className="actions-grid">
                <button
                  className="action-btn primary"
                  onClick={() => navigate("/addproduct")}
                >
                  <span>➕</span>
                  Add Product
                </button>
                <button
                  className="action-btn"
                  onClick={() => navigate("/addcategory")}
                >
                  <span>🏷️</span>
                  Add Category
                </button>
                <button
                  className="action-btn"
                  onClick={() => navigate("/sales")}
                >
                  <span>💰</span>
                  Process Sale
                </button>
                <button
                  className="action-btn"
                  onClick={() => navigate("/reports")}
                >
                  <span>📊</span>
                  View Reports
                </button>
              </div>
            </div>
          </div>

          {/* Inventory Summary */}
          <div className="info-card">
            <div className="card-header">
              <h3>
                <span className="card-icon">📋</span>
                Inventory Summary
              </h3>
            </div>

            <div className="card-body">
              <div className="summary-stats">
                <div className="summary-item">
                  <span>Total Products</span>
                  <strong>{dashboardData.totalProducts}</strong>
                </div>
                <div className="summary-item">
                  <span>Total Stock</span>
                  <strong>
                    {dashboardData.inventorySummary?.totalQuantity || 0}
                  </strong>
                </div>
                <div className="summary-item">
                  <span>Low Stock Items</span>
                  <strong className="warning-text">
                    {dashboardData.lowStockItems.length}
                  </strong>
                </div>
                <div className="summary-item">
                  <span>Estimated Value</span>
                  <strong>₹{dashboardData.totalValue}</strong>
                </div>
              </div>

              <div className="progress-section">
                <h4>Inventory Health</h4>
                <div className="progress-bar">
                  <div
                    className="progress-fill healthy"
                    style={{
                      width: `${
                        Math.min(
                          100,
                          ((dashboardData.totalProducts -
                            dashboardData.lowStockItems.length) /
                            dashboardData.totalProducts) *
                            100
                        ) || 0
                      }%`,
                    }}
                  ></div>
                </div>
                <div className="progress-labels">
                  <span>
                    Healthy:{" "}
                    {dashboardData.totalProducts -
                      dashboardData.lowStockItems.length}
                  </span>
                  <span>Low: {dashboardData.lowStockItems.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="dashboard-footer">
        <div className="footer-card">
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
            <div className="footer-actions">
              <button className="text-btn" onClick={() => navigate("/reports")}>
                View Detailed Reports →
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

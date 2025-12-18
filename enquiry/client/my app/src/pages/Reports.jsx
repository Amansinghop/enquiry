import React, { useState, useEffect } from "react";
import ReportsService from "../service/ReportsService";
import "./Reports.css";

const Reports = () => {
  const [activeTab, setActiveTab] = useState("inventory");
  const [inventorySummary, setInventorySummary] = useState(null);
  const [movementSummary, setMovementSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState("all");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const [inventoryRes, movementRes] = await Promise.all([
        ReportsService.getInentorySummery(),
        ReportsService.getStockMovementSummery(),
      ]);

      setInventorySummary(inventoryRes.data);
      setMovementSummary(movementRes.data);
    } catch (error) {
      console.error("Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  // Function to render inventory report
  const renderInventoryReport = () => (
    <div className="report-content">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">📦</span>
          </div>
          <div className="stat-details">
            <h4>Total Products</h4>
            <p className="stat-number">
              {inventorySummary?.totalProducts || 0}
            </p>
            <p className="stat-label">Active items in inventory</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">📊</span>
          </div>
          <div className="stat-details">
            <h4>Total Stock</h4>
            <p className="stat-number">
              {inventorySummary?.totalQuantity || 0}
            </p>
            <p className="stat-label">Units across all products</p>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            <span className="icon">⚠️</span>
          </div>
          <div className="stat-details">
            <h4>Low Stock Items</h4>
            <p className="stat-number">
              {inventorySummary?.lowStockItems?.length || 0}
            </p>
            <p className="stat-label">Need reorder attention</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="icon">💰</span>
          </div>
          <div className="stat-details">
            <h4>Stock Value</h4>
            <p className="stat-number">
              ₹{(inventorySummary?.totalQuantity || 0) * 100}
            </p>
            <p className="stat-label">Estimated inventory value</p>
          </div>
        </div>
      </div>

      {/* Low Stock Alerts Section */}
      {inventorySummary?.lowStockItems &&
        inventorySummary.lowStockItems.length > 0 && (
          <div className="alerts-section">
            <div className="section-header">
              <h3>
                <span className="alert-icon">⚠️</span>
                Low Stock Alerts ({inventorySummary.lowStockItems.length})
              </h3>
              <span className="priority-label">
                Immediate Attention Required
              </span>
            </div>

            <div className="alerts-grid">
              {inventorySummary.lowStockItems.map((item, index) => {
                const deficit = item.reorderLevel - item.quantity;
                const urgency =
                  deficit > 10 ? "high" : deficit > 5 ? "medium" : "low";

                return (
                  <div key={index} className={`alert-card ${urgency}`}>
                    <div className="alert-header">
                      <h4>{item.productName}</h4>
                      <span className={`urgency-badge ${urgency}`}>
                        {urgency === "high"
                          ? "Critical"
                          : urgency === "medium"
                          ? "Medium"
                          : "Low"}
                      </span>
                    </div>
                    <div className="alert-stats">
                      <div className="stat">
                        <span className="label">Current Stock</span>
                        <span className="value critical">{item.quantity}</span>
                      </div>
                      <div className="stat">
                        <span className="label">Reorder Level</span>
                        <span className="value">{item.reorderLevel}</span>
                      </div>
                      <div className="stat">
                        <span className="label">Deficit</span>
                        <span className="value deficit">-{deficit}</span>
                      </div>
                    </div>
                    <div className="alert-action">
                      <button className="action-btn">Order Now →</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      {/* Inventory Health */}
      <div className="health-section">
        <h3>📈 Inventory Health</h3>
        <div className="health-metrics">
          <div className="metric">
            <div className="metric-bar">
              <div
                className="bar-fill healthy"
                style={{
                  width: `${Math.min(
                    100,
                    (((inventorySummary?.totalProducts || 1) -
                      (inventorySummary?.lowStockItems?.length || 0)) /
                      (inventorySummary?.totalProducts || 1)) *
                      100
                  )}%`,
                }}
              ></div>
            </div>
            <div className="metric-info">
              <span>Healthy Items</span>
              <span>
                {(inventorySummary?.totalProducts || 0) -
                  (inventorySummary?.lowStockItems?.length || 0)}
              </span>
            </div>
          </div>

          <div className="metric">
            <div className="metric-bar">
              <div
                className="bar-fill low"
                style={{
                  width: `${Math.min(
                    100,
                    ((inventorySummary?.lowStockItems?.length || 0) /
                      (inventorySummary?.totalProducts || 1)) *
                      100
                  )}%`,
                }}
              ></div>
            </div>
            <div className="metric-info">
              <span>Low Stock Items</span>
              <span>{inventorySummary?.lowStockItems?.length || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Function to render movement report
  const renderMovementReport = () => (
    <div className="report-content">
      {movementSummary ? (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <span className="icon">📥</span>
              </div>
              <div className="stat-details">
                <h4>Total Purchases</h4>
                <p className="stat-number">{movementSummary.totalPurchases}</p>
                <p className="stat-label">Purchase transactions</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <span className="icon">📤</span>
              </div>
              <div className="stat-details">
                <h4>Total Sales</h4>
                <p className="stat-number">{movementSummary.totalSales}</p>
                <p className="stat-label">Sales transactions</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <span className="icon">⬆️</span>
              </div>
              <div className="stat-details">
                <h4>Purchased Qty</h4>
                <p className="stat-number">
                  {movementSummary.totalPurchasedQty}
                </p>
                <p className="stat-label">Units purchased</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <span className="icon">⬇️</span>
              </div>
              <div className="stat-details">
                <h4>Sold Qty</h4>
                <p className="stat-number">{movementSummary.totalSoldQty}</p>
                <p className="stat-label">Units sold</p>
              </div>
            </div>
          </div>

          {/* Comparison Chart */}
          <div className="chart-section">
            <div className="section-header">
              <h3>📊 Purchase vs Sales Comparison</h3>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="date-select"
              >
                <option value="all">All Time</option>
                <option value="month">Last 30 Days</option>
                <option value="week">Last 7 Days</option>
              </select>
            </div>

            <div className="comparison-chart">
              <div className="chart-row">
                <div className="chart-info">
                  <span className="chart-label purchase">Purchases</span>
                  <span className="chart-value">
                    {movementSummary.totalPurchasedQty} units
                  </span>
                </div>
                <div className="chart-bar">
                  <div
                    className="bar-fill purchase"
                    style={{
                      width: `${Math.min(
                        100,
                        (movementSummary.totalPurchasedQty /
                          (movementSummary.totalPurchasedQty +
                            movementSummary.totalSoldQty)) *
                          100
                      )}%`,
                    }}
                  >
                    <span className="bar-text">
                      {movementSummary.totalPurchasedQty}
                    </span>
                  </div>
                </div>
              </div>

              <div className="chart-row">
                <div className="chart-info">
                  <span className="chart-label sales">Sales</span>
                  <span className="chart-value">
                    {movementSummary.totalSoldQty} units
                  </span>
                </div>
                <div className="chart-bar">
                  <div
                    className="bar-fill sales"
                    style={{
                      width: `${Math.min(
                        100,
                        (movementSummary.totalSoldQty /
                          (movementSummary.totalPurchasedQty +
                            movementSummary.totalSoldQty)) *
                          100
                      )}%`,
                    }}
                  >
                    <span className="bar-text">
                      {movementSummary.totalSoldQty}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Net Stock Change */}
          <div className="net-stock-card">
            <div className="net-header">
              <h4>📈 Net Stock Movement</h4>
              <span className="trend-indicator positive">
                ↗{" "}
                {movementSummary.totalPurchasedQty -
                  movementSummary.totalSoldQty >=
                0
                  ? "Positive"
                  : "Negative"}
              </span>
            </div>
            <div className="net-value">
              <span className="number">
                {movementSummary.totalPurchasedQty -
                  movementSummary.totalSoldQty >=
                0
                  ? "+"
                  : ""}
                {movementSummary.totalPurchasedQty -
                  movementSummary.totalSoldQty}
              </span>
              <span className="unit">units</span>
            </div>
            <p className="net-description">
              {movementSummary.totalPurchasedQty -
                movementSummary.totalSoldQty >=
              0
                ? "Stock is increasing overall"
                : "Stock is decreasing overall"}
            </p>
          </div>
        </>
      ) : (
        <div className="no-data">
          <p>No movement data available</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="reports-page">
      {/* Header */}
      <div className="reports-header">
        <div className="header-content">
          <h1 className="page-title">
            <span className="title-icon">📈</span>
            Reports & Analytics
          </h1>
          <p className="page-subtitle">
            Comprehensive inventory insights and analytics
          </p>
        </div>

        <div className="header-actions">
          <button className="action-btn print" onClick={() => window.print()}>
            <span className="btn-icon">🖨️</span>
            Print Report
          </button>
          <button className="action-btn refresh" onClick={fetchReports}>
            <span className="btn-icon">🔄</span>
            Refresh Data
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="reports-tabs">
        <div className="tabs-container">
          <button
            className={`tab ${activeTab === "inventory" ? "active" : ""}`}
            onClick={() => setActiveTab("inventory")}
          >
            <span className="tab-icon">📦</span>
            <span className="tab-text">Inventory Summary</span>
            <span className="tab-indicator"></span>
          </button>

          <button
            className={`tab ${activeTab === "movement" ? "active" : ""}`}
            onClick={() => setActiveTab("movement")}
          >
            <span className="tab-icon">📊</span>
            <span className="tab-text">Stock Movement</span>
            <span className="tab-indicator"></span>
          </button>

          <button
            className={`tab ${activeTab === "detailed" ? "active" : ""}`}
            onClick={() => setActiveTab("detailed")}
          >
            <span className="tab-icon">📋</span>
            <span className="tab-text">Detailed History</span>
            <span className="tab-indicator"></span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="reports-content">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading reports data...</p>
          </div>
        ) : (
          <>
            {activeTab === "inventory" && renderInventoryReport()}
            {activeTab === "movement" && renderMovementReport()}
            {activeTab === "detailed" && (
              <div className="report-content">
                <div className="coming-soon">
                  <div className="coming-soon-icon">🔧</div>
                  <h3>Detailed History</h3>
                  <p>
                    This section is under development and will be available
                    soon.
                  </p>
                  <p>
                    It will include complete transaction history with filters
                    and export options.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="reports-footer">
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
          <div className="footer-note">
            <span className="note-icon">ℹ️</span>
            <span className="note-text">
              Data is fetched in real-time from your inventory system
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;

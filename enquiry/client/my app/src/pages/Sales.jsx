import React, { useState, useEffect } from "react";
import ProductService from "../service/ProductService";
import SaleService from "../service/SaleService";
import "./Sales.css";

const Sales = () => {
  const [remark, setRemark] = useState("");
  const [items, setItems] = useState([{ productId: "", quantity: 1 }]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ show: false, text: "", type: "" });
  const [saleTotal, setSaleTotal] = useState(0);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    calculateTotal();
  }, [items, products]);

  const fetchProducts = async () => {
    try {
      const response = await ProductService.GetProduct();
      setProducts(response.data);
    } catch (error) {
      showMessage("Failed to load products", "error");
      console.error("Error fetching products:", error);
    }
  };

  const getSelectedProduct = (productId) => {
    return products.find((p) => p.id === parseInt(productId));
  };

  const calculateTotal = () => {
    const total = items.reduce((sum, item) => {
      const product = getSelectedProduct(item.productId);
      return product ? sum + product.unitPrice * item.quantity : sum;
    }, 0);
    setSaleTotal(total);
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    if (field === "quantity") {
      newItems[index][field] = parseInt(value) || 1;
    } else {
      newItems[index][field] = value;
    }
    setItems(newItems);
  };

  const addProductRow = () => {
    setItems([...items, { productId: "", quantity: 1 }]);
  };

  const removeProductRow = (index) => {
    if (items.length > 1) {
      const newItems = items.filter((_, i) => i !== index);
      setItems(newItems);
    }
  };

  const showMessage = (text, type) => {
    setMessage({ show: true, text, type });
    setTimeout(() => {
      setMessage({ show: false, text: "", type: "" });
    }, 5000);
  };

  const validateSale = () => {
    if (!remark.trim()) {
      showMessage("Please enter a remark for this sale", "error");
      return false;
    }

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.productId) {
        showMessage(`Please select a product for item ${i + 1}`, "error");
        return false;
      }
      if (item.quantity < 1) {
        showMessage(`Quantity must be at least 1 for item ${i + 1}`, "error");
        return false;
      }

      const product = getSelectedProduct(item.productId);
      if (!product) {
        showMessage(`Invalid product selected for item ${i + 1}`, "error");
        return false;
      }
    }

    return true;
  };

  const saveSale = async () => {
    if (!validateSale()) return;

    const saleData = {
      remark: remark.trim(),
      items: items.map((item) => ({
        productId: parseInt(item.productId),
        quantity: parseInt(item.quantity),
      })),
    };

    console.log("Sending sale data:", saleData);

    setLoading(true);
    try {
      await SaleService.ProcessSale(saleData);

      showMessage(
        "✅ Sale recorded successfully! Stock has been updated.",
        "success"
      );

      // Reset form
      setRemark("");
      setItems([{ productId: "", quantity: 1 }]);
    } catch (error) {
      console.error("Error processing sale:", error);
      showMessage("Failed to record sale. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setRemark("");
    setItems([{ productId: "", quantity: 1 }]);
    setMessage({ show: false, text: "", type: "" });
  };

  return (
    <div className="sales-page">
      {/* Header */}
      <div className="sales-header">
        <div className="header-content">
          <h1 className="page-title">
            <span className="title-icon">💰</span>
            New Sale
          </h1>
          <p className="page-subtitle">Record customer sale transactions</p>
        </div>

        <div className="header-actions">
          <button className="action-btn clear" onClick={clearForm}>
            <span className="btn-icon">🗑️</span>
            Clear Form
          </button>
          <button className="action-btn refresh" onClick={fetchProducts}>
            <span className="btn-icon">🔄</span>
            Refresh Products
          </button>
        </div>
      </div>

      {/* Message Alert */}
      {message.show && (
        <div className={`message-alert ${message.type}`}>{message.text}</div>
      )}

      <div className="sales-container">
        {/* Left Side - Sale Form */}
        <div className="sales-form">
          <div className="form-section">
            <div className="section-header">
              <h3>
                <span className="section-icon">📝</span>
                Sale Details
              </h3>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">💬</span>
                Sale Remark
              </label>
              <input
                type="text"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="e.g., Customer Order #1234, Walk-in Customer, Online Order, etc."
                className="form-input"
              />
              <div className="form-hint">
                Enter details about this sale transaction
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="section-header">
              <h3>
                <span className="section-icon">🛍️</span>
                Sale Items
              </h3>
              <button
                type="button"
                onClick={addProductRow}
                className="add-item-btn"
              >
                <span className="btn-icon">+</span>
                Add Item
              </button>
            </div>

            <div className="items-list">
              {items.map((item, index) => {
                const product = getSelectedProduct(item.productId);
                const itemTotal = product
                  ? product.unitPrice * item.quantity
                  : 0;

                return (
                  <div key={index} className="sale-item-card">
                    <div className="item-row">
                      <div className="item-field">
                        <label className="field-label">Product</label>
                        <select
                          value={item.productId}
                          onChange={(e) =>
                            handleItemChange(index, "productId", e.target.value)
                          }
                          className="form-select"
                        >
                          <option value="">Select a product...</option>
                          {products.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} (SKU: {p.sku}) - ₹{p.unitPrice}
                            </option>
                          ))}
                        </select>
                        {product && (
                          <div className="product-details">
                            <span className="detail">
                              Cost: ₹{product.costPrice}
                            </span>
                            <span className="detail">
                              Stock: {product.stock || "N/A"}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="item-field">
                        <label className="field-label">Quantity</label>
                        <div className="quantity-controls">
                          <button
                            type="button"
                            onClick={() =>
                              handleItemChange(
                                index,
                                "quantity",
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            className="qty-btn"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleItemChange(
                                index,
                                "quantity",
                                e.target.value
                              )
                            }
                            className="quantity-input"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleItemChange(
                                index,
                                "quantity",
                                item.quantity + 1
                              )
                            }
                            className="qty-btn"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {product && (
                        <>
                          <div className="item-field">
                            <label className="field-label">Price Each</label>
                            <div className="price-display">
                              ₹{product.unitPrice}
                            </div>
                          </div>

                          <div className="item-field">
                            <label className="field-label">Item Total</label>
                            <div className="total-display highlight">
                              ₹{itemTotal}
                            </div>
                          </div>
                        </>
                      )}

                      {items.length > 1 && (
                        <div className="item-actions">
                          <button
                            type="button"
                            onClick={() => removeProductRow(index)}
                            className="remove-btn"
                            title="Remove item"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="sales-summary">
          <div className="summary-card">
            <div className="summary-header">
              <h3>
                <span className="summary-icon">🧾</span>
                Order Summary
              </h3>
            </div>

            <div className="summary-items">
              {items
                .filter((item) => item.productId)
                .map((item, index) => {
                  const product = getSelectedProduct(item.productId);
                  if (!product) return null;

                  return (
                    <div key={index} className="summary-item">
                      <div className="item-info">
                        <div className="item-name">{product.name}</div>
                        <div className="item-meta">
                          <span>Qty: {item.quantity}</span>
                          <span>@ ₹{product.unitPrice}</span>
                        </div>
                      </div>
                      <div className="item-total">
                        ₹{product.unitPrice * item.quantity}
                      </div>
                    </div>
                  );
                })}
            </div>

            {items.filter((item) => item.productId).length === 0 && (
              <div className="empty-summary">
                <div className="empty-icon">🛒</div>
                <p>Add products to see order summary</p>
              </div>
            )}

            <div className="summary-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>₹{saleTotal}</span>
              </div>

              <div className="total-row">
                <span>Tax (0%)</span>
                <span>₹0</span>
              </div>

              <div className="total-row discount-row">
                <span>
                  <span className="discount-icon">🎁</span>
                  Discount
                </span>
                <span>₹0</span>
              </div>

              <div className="total-row grand-total">
                <span>Total Amount</span>
                <strong>₹{saleTotal}</strong>
              </div>
            </div>

            <div className="summary-stats">
              <div className="stat">
                <span className="stat-label">Items</span>
                <span className="stat-value">
                  {items.filter((item) => item.productId).length}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Total Quantity</span>
                <span className="stat-value">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </div>
            </div>

            <div className="summary-actions">
              <button
                onClick={saveSale}
                className="btn-process-sale"
                disabled={
                  loading || items.filter((item) => item.productId).length === 0
                }
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span className="btn-icon">✅</span>
                    Process Sale
                  </>
                )}
              </button>

              <div className="action-note">
                <span className="note-icon">ℹ️</span>
                <span className="note-text">
                  This will reduce stock levels for sold items
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;

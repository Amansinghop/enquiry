import React, { useState, useEffect } from "react";
import PurchaseService from "../service/PurchaseService";
import ProductService from "../service/ProductService";
import "./Purchase.css";

const Purchase = () => {
  const [remark, setRemark] = useState("");
  const [items, setItems] = useState([{ productId: "", quantity: 1 }]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ show: false, text: "", type: "" });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await ProductService.GetProduct();
      setProducts(response.data);
    } catch (error) {
      showMessage("Failed to load products", "error");
      console.error("Error fetching products:", error);
    }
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

  const addItem = () => {
    setItems([...items, { productId: "", quantity: 1 }]);
  };

  const removeItem = (index) => {
    if (items.length > 1) {
      const newItems = [...items];
      newItems.splice(index, 1);
      setItems(newItems);
    }
  };

  const getSelectedProduct = (productId) => {
    return products.find((p) => p.id === parseInt(productId));
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => {
      const product = getSelectedProduct(item.productId);
      if (product && item.quantity > 0) {
        return total + product.costPrice * item.quantity;
      }
      return total;
    }, 0);
  };

  const showMessage = (text, type) => {
    setMessage({ show: true, text, type });
    setTimeout(() => {
      setMessage({ show: false, text: "", type: "" });
    }, 5000);
  };

  const validatePurchase = () => {
    if (!remark.trim()) {
      showMessage("Please enter a remark for this purchase", "error");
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
    }

    return true;
  };

  const processPurchase = async () => {
    if (!validatePurchase()) return;

    const purchaseData = {
      remark: remark.trim(),
      items: items.map((item) => ({
        productId: parseInt(item.productId),
        quantity: parseInt(item.quantity),
      })),
    };

    console.log("Sending purchase data:", purchaseData);

    setLoading(true);
    try {
      await PurchaseService.processPurchase(purchaseData);

      showMessage(
        "✅ Purchase recorded successfully! Stock has been updated.",
        "success"
      );

      // Reset form
      setRemark("");
      setItems([{ productId: "", quantity: 1 }]);
    } catch (error) {
      console.error("Error processing purchase:", error);
      showMessage("Failed to record purchase. Please try again.", "error");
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
    <div className="purchase-page">
      <div className="purchase-header">
        <h1 className="page-title">Purchase Management</h1>
        <p className="page-subtitle">Record incoming stock from suppliers</p>
      </div>

      {/* Message Alert */}
      {message.show && (
        <div className={`message-alert ${message.type}`}>{message.text}</div>
      )}

      <div className="purchase-container">
        {/* Left Side - Purchase Form */}
        <div className="purchase-form">
          <div className="form-section">
            <h3>Purchase Details</h3>
            <div className="form-group">
              <label className="form-label">Supplier/Remark</label>
              <input
                type="text"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="e.g., Supplier: ABC Corp, Invoice #12345"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-section">
            <div className="section-header">
              <h3>Purchase Items</h3>
              <button type="button" onClick={addItem} className="add-item-btn">
                + Add Item
              </button>
            </div>

            {items.map((item, index) => {
              const product = getSelectedProduct(item.productId);
              const itemTotal = product ? product.costPrice * item.quantity : 0;

              return (
                <div key={index} className="purchase-item-card">
                  <div className="item-row">
                    <div className="item-field">
                      <label>Product</label>
                      <select
                        value={item.productId}
                        onChange={(e) =>
                          handleItemChange(index, "productId", e.target.value)
                        }
                        className="form-select"
                      >
                        <option value="">Select Product</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} (SKU: {p.sku})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="item-field">
                      <label>Quantity</label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleItemChange(index, "quantity", e.target.value)
                        }
                        className="quantity-input"
                      />
                    </div>

                    <div className="item-field">
                      <label>Cost Each</label>
                      <div className="cost-display">
                        {product ? `₹${product.costPrice}` : "₹0"}
                      </div>
                    </div>

                    <div className="item-field">
                      <label>Item Total</label>
                      <div className="total-display">₹{itemTotal}</div>
                    </div>

                    {items.length > 1 && (
                      <div className="item-actions">
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="remove-btn"
                          title="Remove item"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>

                  {product && (
                    <div className="item-details">
                      <span>SKU: {product.sku}</span>
                      <span>Selling Price: ₹{product.unitPrice}</span>
                      <span>Reorder Level: {product.reorderLevel}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="purchase-summary">
          <div className="summary-card">
            <h3>Purchase Summary</h3>

            <div className="summary-items">
              {items
                .filter((item) => item.productId)
                .map((item, index) => {
                  const product = getSelectedProduct(item.productId);
                  if (!product) return null;

                  return (
                    <div key={index} className="summary-item">
                      <div className="item-name">
                        {product.name} × {item.quantity}
                      </div>
                      <div className="item-cost">
                        ₹{product.costPrice * item.quantity}
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="summary-totals">
              <div className="total-row">
                <span>Total Items:</span>
                <span>{items.filter((item) => item.productId).length}</span>
              </div>

              <div className="total-row">
                <span>Total Quantity:</span>
                <span>
                  {items.reduce((sum, item) => sum + (item.quantity || 0), 0)}
                </span>
              </div>

              <div className="total-row main-total">
                <span>Total Cost:</span>
                <strong>₹{calculateTotal()}</strong>
              </div>
            </div>

            <div className="summary-actions">
              <button
                onClick={clearForm}
                className="btn-clear"
                disabled={loading}
              >
                Clear Form
              </button>

              <button
                onClick={processPurchase}
                className="btn-submit"
                disabled={
                  loading || items.filter((item) => item.productId).length === 0
                }
              >
                {loading ? "Processing..." : "✅ Confirm Purchase"}
              </button>
            </div>

            <div className="summary-note">
              <p>
                Note: This will increase stock levels for selected products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Purchase;

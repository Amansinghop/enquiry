import React from "react";
import "./../styles/main.css";
import { useNavigate } from "react-router-dom";

export default function MenuBar({ active, onChange }) {
  const nevigate = useNavigate();
  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "products", label: "Products" },
    { id: "categories", label: "Categories" },
    { id: "stock", label: "Stock" },
    { id: "sales", label: "Sales" },
    { id: "purchase", label: "Purchase" },
    { id: "reports", label: "Reports" },
  ];
  function handalClick(tabId) {
    onChange && onChange(tabId);
    nevigate(`/${tabId}`);
  }

  return (
    <nav className="menubar" role="navigation" aria-label="Admin menu">
      <ul className="menubar-list">
        {tabs.map((t) => (
          <li
            key={t.id}
            className={`menubar-item ${active === t.id ? "active" : ""}`}
            onClick={() => handalClick(t.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && onChange && onChange(t.id)}
          >
            {t.label}
            <span className="underline" />
          </li>
        ))}
      </ul>
    </nav>
  );
}

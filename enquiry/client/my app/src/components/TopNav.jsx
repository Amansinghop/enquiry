import React from "react";
import "./../styles/main.css";

export default function TopNav({ onSearch }) {
  return (
    <header className="topnav">
      <div className="topnav-left">
        <div className="logo">ITOPIAS</div>
      </div>

      <div className="topnav-center">
        <div className="search">
          <input
            className="search-input"
            type="search"
            placeholder="Search products, SKUs, orders..."
            aria-label="Search"
            onKeyDown={(e) => {
              if (e.key === "Enter" && onSearch) onSearch(e.target.value);
              console.log(e.target.value);
            }}
          />
          <button className="search-btn" aria-label="Search">
            🔍
          </button>
        </div>
      </div>

      <div className="topnav-right">
        <button className="icon-btn" title="Notifications">
          🔔
        </button>
        <button className="icon-btn" title="Settings">
          ⚙️
        </button>
        <div className="profile">
          <div className="profile-avatar">A</div>
        </div>
      </div>
    </header>
  );
}

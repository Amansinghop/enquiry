import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopNav from "./components/TopNav";
import MenuBar from "./components/MenuBar";
import Dashboard from "./components/Dashboard";
import ProductCard from "./components/ProductCard";
import Products from "./pages/Products";
import "./styles/main.css";
import Categories from "./pages/Categories";
import Stock from "./pages/Stock";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";
import AddProduct from "./pages/AddProduct";
import AddCategory from "./pages/AddCategory";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  function handleSearch(query) {
    console.log("Search:", query);
    // call your API or route to search page
  }

  return (
    <BrowserRouter>
      <TopNav onSearch={handleSearch} />
      <MenuBar active={activeTab} onChange={(id) => setActiveTab(id)} />

      <Routes>
        <Route
          path="/dashboard"
          element={<Dashboard section={"dashboard"} />}
        />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/stock" element={<Stock />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/addcategory" element={<AddCategory />} />;
      </Routes>
    </BrowserRouter>
  );
}

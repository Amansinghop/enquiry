import { Category } from "@mui/icons-material";
import React, { useState, useEffect } from "react";
import CategoryCard from "../components/CategoryCard";
import CategoryService from "../service/CategoryService";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const nevigate = useNavigate();
  const [categories, setCategories] = useState([]);

  const handleCategoryDeleted = (deletedProductId) => {
    setCategories((prevCategories) =>
      prevCategories.filter((category) => category.id !== deletedCategoryId)
    );
  };

  const fetchCategories = async () => {
    try {
      const response = await CategoryService.GetCategories().then((res) => {
        setCategories(res.data);
        console.log(res);
      });
    } catch (e) {
      console.log("Error on fetching Categories");
      console.log(e);
    }
  };
  useEffect(() => {
    fetchCategories();
  }, []);
  function handleclick() {
    nevigate("/addcategory");
  }
  return (
    <>
      <div className="add-product-button-div">
        <button className="add-product-button" onClick={handleclick}>
          Add Product
        </button>
      </div>
      <div className="categories-area">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onCategoryDeleted={handleCategoryDeleted}
          />
        ))}
      </div>
    </>
  );
};

export default Categories;

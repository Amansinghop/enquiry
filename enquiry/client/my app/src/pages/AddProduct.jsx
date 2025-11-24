import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./AddProduct.css";
import { Description } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ProductService from "../service/ProductService";
import CategoryService from "../service/CategoryService";

const AddProduct = () => {
  const nevigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    description: "",
    sku: "",
    unitPrice: null,
    costPrice: null,
    reorderLevel: null,
    category: { id: null },
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "categoryId") {
      const categoryId = value === "" ? null : parseInt(value);
      setProduct({
        ...product,
        category: { id: categoryId },
      });
    } else {
      setProduct({ ...product, [name]: value });
    }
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
  const saveProduct = (e) => {
    e.preventDefault();
    try {
      ProductService.SaveProduct(product).then((resp) => {
        console.log(resp);
        nevigate("/products");
      });
    } catch (e) {
      console.log("Error in saving product");
      console.log(e);
    }
  };

  const reset = (e) => {
    e.preventDefault();
    setProduct({
      name: "",
      description: "",
      sku: "",
      unitPrice: "",
      costPrice: "",
      reorderLevel: "",
      category: { id: "" },
    });
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  return (
    <>
      <h1 className="add-product-headding">Add Product </h1>
      <form className="form-box">
        <div className="form-field">
          <label className="form-lebal">Product Name</label>
          <br />
          <input
            className="form-input"
            name="name"
            value={product.name}
            onChange={handleChange}
            type="text"
          />
        </div>
        <div className="form-field">
          <label className="form-lebal">sku (PTO-001)</label>
          <br />
          <input
            className="form-input"
            name="sku"
            value={product.sku}
            onChange={handleChange}
            type="text"
          />
        </div>
        <div className="form-field">
          <label className="form-lebal">Product Description</label>
          <br />
          <input
            className="form-input"
            name="description"
            value={product.description}
            onChange={handleChange}
            type="text"
          />
        </div>
        <div className="form-field">
          <label className="form-lebal">Product unit price</label>
          <br />
          <input
            className="form-input"
            name="unitPrice"
            value={product.unitPrice}
            onChange={handleChange}
            type="number"
          />
        </div>
        <div className="form-field">
          <label className="form-lebal">Product cost price</label>
          <br />
          <input
            className="form-input"
            name="costPrice"
            value={product.costPrice}
            onChange={handleChange}
            type="number"
          />
        </div>
        <div className="form-field">
          <label className="form-lebal">Product Reorder level</label>
          <br />
          <input
            className="form-input"
            name="reorderLevel"
            value={product.reorderLevel}
            onChange={handleChange}
            type="number"
          />
        </div>
        <div className="form-field">
          <label className="form-lebal">Category</label>
          <br />
          <select
            className="form-input"
            name="categoryId"
            value={product.category.id || ""}
            onChange={handleChange}
          >
            <option value="">Select a category</option>
            {categories &&
              categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
          </select>
        </div>
      </form>
      <div className="button-box">
        <button className="form-button" onClick={saveProduct}>
          Save
        </button>
        <button className="form-button" onClick={reset}>
          Reset
        </button>
        <button
          className="form-button"
          onClick={() => {
            nevigate("/products");
          }}
        >
          Cancle
        </button>
      </div>
    </>
  );
};

export default AddProduct;

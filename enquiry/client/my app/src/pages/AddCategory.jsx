import React, { useState } from "react";
import CategoryService from "../service/CategoryService";
import { useNavigate } from "react-router-dom";

const AddCategory = () => {
  const nevigate = useNavigate();
  const [category, setCategory] = useState({
    name: "",
    description: "",
  });
  const handlechange = (e) => {
    const { name, value } = e.target;
    setCategory({ ...category, [name]: value });
  };
  const saveCategory = (e) => {
    e.preventDefault();
    try {
      CategoryService.saveCategory(category).then((resp) => {
        console.log(resp);
        nevigate("/categories");
      });
    } catch (e) {
      console.log("Error in saving categories");
      console.log(e);
    }
  };

  const reset = (e) => {
    e.preventDefault();
    setCategory({
      name: "",
      description: "",
    });
  };

  return (
    <>
      <h1 className="add-product-headding">Add Category </h1>
      <form className="form-box">
        <div className="form-field">
          <label className="form-lebal">Ctegory Name</label>
          <br />
          <input
            className="form-input"
            name="name"
            value={category.name}
            onChange={handlechange}
            type="text"
          />
        </div>

        <div className="form-field">
          <label className="form-lebal">Category Description</label>
          <br />
          <input
            className="form-input"
            name="description"
            value={category.description}
            onChange={handlechange}
            type="text"
          />
        </div>
      </form>
      <div className="button-box">
        <button className="form-button" onClick={saveCategory}>
          Save
        </button>
        <button className="form-button" onClick={reset}>
          Reset
        </button>
        <button
          className="form-button"
          onClick={() => {
            nevigate("/categories");
          }}
        >
          Cancle
        </button>
      </div>
    </>
  );
};

export default AddCategory;

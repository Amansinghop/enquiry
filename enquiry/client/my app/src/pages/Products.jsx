import React, { useEffect, useState } from "react";
import ProductService from "../service/ProductService";
import ProductCard from "../components/ProductCard";
import "./Products.css";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [loading, setloading] = useState(true);
  const [products, setproducts] = useState([]);
  const nevigate = useNavigate();
  function handleclick() {
    nevigate("/addproduct");
  }

  const handleProductDeleted = (deletedProductId) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== deletedProductId)
    );
  };

  const fetchData = async () => {
    setloading(true);
    try {
      const response = await ProductService.GetProduct().then((res) => {
        setproducts(res.data);
        console.log(res);
      });
    } catch (e) {
      console.log("Error aa gaya");
      console.log(e);
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  console.log(products);

  return (
    <>
      <div className="add-product-button-div">
        <button className="add-product-button" onClick={handleclick}>
          Add Product
        </button>
      </div>
      <div className="productsection">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            handleProductDeleted={handleProductDeleted}
          />
        ))}
      </div>
    </>
  );
};

export default Products;

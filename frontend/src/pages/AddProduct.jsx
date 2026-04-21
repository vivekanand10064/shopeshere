import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    description: ""
  });

  const navigate = useNavigate();

  // 🔥 GET USER (FIX)
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 LOGIN CHECK
  if (!user) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Login required 🔐</h2>
        <button onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  // 🔐 ADMIN CHECK
  if (user.role !== "ADMIN") {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Access Denied ❌</h2>
        <p>Only admin can add products</p>
      </div>
    );
  }

  // 🔄 Handle input
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // 🚀 Submit
  const handleSubmit = async () => {
    // ❗ Validation
    if (!product.name || !product.price) {
      alert("Name and Price are required ❗");
      return;
    }

    try {
      // 🔥 PASS ROLE (IMPORTANT)
      await api.post(`/products?role=${user.role}`, product);

      alert("Product Added ✅");

      // 🔄 Reset form
      setProduct({
        name: "",
        price: "",
        image: "",
        description: ""
      });

      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error adding product ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Product 🛒</h2>

      <input
        name="name"
        placeholder="Product Name"
        value={product.name}
        onChange={handleChange}
      /><br /><br />

      <input
        name="price"
        type="number"
        placeholder="Price"
        value={product.price}
        onChange={handleChange}
      /><br /><br />

      <input
        name="image"
        placeholder="Image URL"
        value={product.image}
        onChange={handleChange}
      /><br /><br />

      <input
        name="description"
        placeholder="Description"
        value={product.description}
        onChange={handleChange}
      /><br /><br />

      <button
        style={{
          background: "green",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
        onClick={handleSubmit}
      >
        Add Product
      </button>
    </div>
  );
}
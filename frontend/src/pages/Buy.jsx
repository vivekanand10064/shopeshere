import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import "../index.css";

export default function Buy() {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product;

  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  let username = "";
  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));
    username = payload.sub;
  }

  const handlePayment = async () => {
    try {
      setLoading(true);

      // ⏳ fake delay
      await new Promise(res => setTimeout(res, 2000));

      await api.post("/orders", {
        username,
        productName: product.name,
        price: product.price
      });

      setLoading(false);
      alert("✅ Payment Successful 🎉");
      navigate("/orders");

    } catch (err) {
      setLoading(false);
      alert("❌ Something went wrong");
    }
  };

  if (!product) return <h2>No product selected</h2>;

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <h2>Checkout 🛍️</h2>

        {product.image && (
          <img src={product.image} alt={product.name} />
        )}

        <h3>{product.name}</h3>
        <p className="price">₹{product.price}</p>

        <button
          className="pay-btn"
          onClick={handlePayment}
          disabled={loading}
        >
          {loading ? "Processing..." : "Pay Now 💳"}
        </button>
      </div>
    </div>
  );
}
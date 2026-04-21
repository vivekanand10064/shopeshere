import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "../features/cartSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import "../index.css";

export default function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 NOT LOGGED IN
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

  // 💰 TOTAL
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ❌ REMOVE ITEM
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  // ➕ INCREASE
  const handleIncrease = (item) => {
    dispatch(addToCart(item));
  };

  // ➖ DECREASE
  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  // 💳 BUY ALL
  const handleBuyAll = async () => {
    if (cart.length === 0) {
      alert("Cart is empty ❌");
      return;
    }

    try {
      setLoading(true);

      // ⏳ Fake payment delay
      await new Promise((res) => setTimeout(res, 2000));

      // 🔥 SEND ORDERS
      for (let item of cart) {
        await api.post("/orders", {
          username: user.username,
          productName: item.name,
          price: item.price * item.quantity
        });
      }

      dispatch(clearCart());
      setLoading(false);

      alert("✅ Purchase Successful 🎉");

      navigate("/orders");

    } catch (err) {
      console.log(err);
      setLoading(false);
      alert("❌ Error during purchase");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px"
              }}
            >
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              {/* 🔥 QUANTITY */}
              <div style={{ marginTop: "10px" }}>
                <button onClick={() => handleDecrease(item.id)}>
                  -
                </button>

                <span style={{ margin: "0 10px" }}>
                  {item.quantity}
                </span>

                <button onClick={() => handleIncrease(item)}>
                  +
                </button>
              </div>

              {/* ❌ REMOVE */}
              <button
                style={{
                  marginTop: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "6px 12px",
                  cursor: "pointer",
                  borderRadius: "5px"
                }}
                onClick={() => handleRemove(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          {/* 💰 TOTAL */}
          <h3>Total: ₹{total}</h3>

          {/* 💳 BUY BUTTON */}
          <button
            onClick={handleBuyAll}
            disabled={loading}
            style={{
              background: "green",
              color: "white",
              padding: "12px 20px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "10px"
            }}
          >
            {loading ? (
              <>
                <span className="spinner"></span> Processing...
              </>
            ) : (
              "Buy All 🛍️"
            )}
          </button>
        </>
      )}
    </div>
  );
}
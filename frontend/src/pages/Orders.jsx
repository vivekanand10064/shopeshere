import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../index.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [, setTick] = useState(0); // 🔥 for live re-render
  const navigate = useNavigate();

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

  // 📦 FETCH + AUTO REFRESH
  useEffect(() => {
    const fetchOrders = () => {
      api.get(`/orders/${user.username}`)
        .then(res => setOrders(res.data))
        .catch(console.log);
    };

    fetchOrders();

    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, [user.username]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 2000); // 🔥 every 2 seconds

    return () => clearInterval(interval);
  }, []);

  // 🔥 STEP LOGIC
  const getStep = (order) => {
    if (!order.createdAt) return 1;

    const now = Date.now();
    const created = new Date(order.createdAt).getTime();
    const diff = Math.floor((now - created) / 2000);

    if (diff >= 3) return 3;
    if (diff >= 2) return 2;
    return 1;
  };

  const getProgress = (order) => {
    if (!order.createdAt) return 0;

    const now = Date.now();
    const created = new Date(order.createdAt).getTime();

    const diff = Math.floor((now - created) / 2000); // 🔥 step every 2 sec

    switch (diff) {
      case 0:
        return 10;
      case 1:
        return 30;
      case 2:
        return 60;
      default:
        return 100;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders 📦</h2>

      {orders.length === 0 ? (
        <p>No orders yet 😢</p>
      ) : (
        orders.map((o) => {
          const step = getStep(o);
          const progress = getProgress(o);

          return (
            <div key={o.id} className="order-card">
              <h3>{o.productName}</h3>
              <p>₹{o.price}</p>

              <p>Status: <b>{o.status}</b></p>

              {/* 🔥 SINGLE CLEAN TRACK */}
              <div className="track-wrapper">

                {/* ICONS */}
                <div className="track-icons">
                  <span className={step >= 1 ? "active" : ""}>📦</span>
                  <span className={step >= 2 ? "active" : ""}>🚚</span>
                  <span className={step >= 3 ? "active" : ""}>✅</span>
                </div>

                {/* PROGRESS BAR */}
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                {/* LABELS */}
                <div className="progress-labels">
                  <span className={step >= 1 ? "active-label" : ""}>Placed</span>
                  <span className={step >= 2 ? "active-label" : ""}>Shipped</span>
                  <span className={step >= 3 ? "active-label" : ""}>Delivered</span>
                </div>

              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
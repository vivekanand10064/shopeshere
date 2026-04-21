import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function Signup() {
  const [user, setUser] = useState({
    username: "",
    password: "",
    role: "USER" // 🔥 always USER
  });

  const navigate = useNavigate();

  const handleSignup = async () => {
    // 🔐 VALIDATION
    if (!user.username || !user.password) {
      alert("All fields are required ❌");
      return;
    }

    try {
      const res = await api.post("/auth/signup", user);

      // 🔥 SHOW BACKEND MESSAGE
      alert(res.data);

      // only navigate if success
      if (res.data.includes("✅")) {
        navigate("/login");
      }

    } catch (err) {
      alert("Signup failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup 📝</h2>

      <input
        type="text"
        placeholder="Username"
        value={user.username}
        onChange={e => setUser({ ...user, username: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        value={user.password}
        onChange={e => setUser({ ...user, password: e.target.value })}
      />

      {/* 🔥 REMOVED ADMIN OPTION */}
      {/* role is fixed as USER */}

      <button className="btn" onClick={handleSignup}>
        Signup
      </button>
    </div>
  );
}
import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "USER" // 🔥 default
  });

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      alert("All fields required ❌");
      return;
    }

    try {
      const res = await api.post("/auth/login", form);

      const user = res.data;

      // 🔥 ROLE CHECK (IMPORTANT)
      if (user.role !== form.role) {
        alert("Wrong role selected ❌");
        return;
      }

      // save user
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login Success ✅");

      navigate("/");
    } catch (err) {
      alert("Invalid username or password ❌");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login 🔐</h2>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) =>
          setForm({ ...form, username: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      {/* 🔥 ROLE SELECTOR */}
      <select
        onChange={(e) =>
          setForm({ ...form, role: e.target.value })
        }
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
      </select>

      <button className="btn" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}
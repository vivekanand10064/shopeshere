import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import AddProduct from "./pages/AddProduct";
import Buy from "./pages/Buy";
import Orders from "./pages/Orders";

// Components
import Footer from "./components/Footer";

// 🔐 ADMIN PROTECTED ROUTE
function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "ADMIN") {
    return (
      <h2 style={{ padding: "20px", textAlign: "center" }}>
        Access Denied ❌ (Admin only)
      </h2>
    );
  }

  return children;
}

// 🔐 USER PROTECTED ROUTE (for cart, orders, buy)
function UserRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* MAIN CONTENT */}
        <div className="content">
          <Routes>

            {/* 🌐 PUBLIC ROUTES */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* 🔐 USER ROUTES */}
            <Route
              path="/cart"
              element={
                <UserRoute>
                  <Cart />
                </UserRoute>
              }
            />

            <Route
              path="/buy"
              element={
                <UserRoute>
                  <Buy />
                </UserRoute>
              }
            />

            <Route
              path="/orders"
              element={
                <UserRoute>
                  <Orders />
                </UserRoute>
              }
            />

            {/* 👑 ADMIN ROUTE */}
            <Route
              path="/add"
              element={
                <AdminRoute>
                  <AddProduct />
                </AdminRoute>
              }
            />

            {/* ❌ 404 */}
            <Route
              path="*"
              element={
                <h2 style={{ padding: "20px" }}>
                  Page Not Found ❌
                </h2>
              }
            />

          </Routes>
        </div>

        {/* FOOTER */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
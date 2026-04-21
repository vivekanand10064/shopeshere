import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import api from "../api/axios";
import "../index.css";

// 🔥 IMAGE
const getImage = (name) => {
  const key = name?.toLowerCase();

  if (key.includes("laptop")) return "/images/laptop.jpg";
  if (key.includes("mobile") || key.includes("phone")) return "/images/mobile.jpg";
  if (key.includes("headphone")) return "/images/headphone.jpg";
  if (key.includes("earbud")) return "/images/earbuds.jpg";
  if (key.includes("tv")) return "/images/tv.jpg";
  if (key.includes("gaming console")) return "/images/gaming console.jpg";
  if (key.includes("watch")) return "/images/watch.jpg";
  if (key.includes("ipad")) return "/images/ipad.jpg";
  if (key.includes("ssd")) return "/images/ssd.jpg";
  if (key.includes("hard drive")) return "/images/harddisk.jpg";
  if (key.includes("camera")) return "/images/camera.jpg";
  if (key.includes("keyboard")) return "/images/keyboard.jpg";
  if (key.includes("mouse")) return "/images/mouse.jpg";
  if (key.includes("tablet")) return "/images/tab.jpg";
  if (key.includes("speaker")) return "/images/speaker.jpg";
  if (key.includes("monitor")) return "/images/monitor.jpg";
  if (key.includes("bag")) return "/images/bag.jpg";

  return "/images/default.jpg";
};

// 🔥 CATEGORY
const getCategory = (name) => {
  const key = name?.toLowerCase();

  if (key.includes("mobile")) return "Mobiles";
  if (key.includes("bag")) return "Bags";

  if (key.includes("laptop") || key.includes("monitor") || key.includes("tablet"))
    return "Electronics";

  if (key.includes("tv")) return "TV";
  if (key.includes("camera")) return "Camera";

  if (key.includes("speaker") || key.includes("headphone"))
    return "Audio";

  if (key.includes("watch")) return "Watches";

  return "Others";
};

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [category, setCategory] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "ADMIN";

  // 📦 FETCH
  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(console.log);
  }, []);

  // 🔍 FILTER
  const filteredProducts = products
    .filter(p => p.name?.toLowerCase().includes(search.toLowerCase()))
    .filter(p => {
      if (filter === "low") return p.price < 10000;
      if (filter === "mid") return p.price <= 50000;
      if (filter === "high") return p.price > 50000;
      return true;
    })
    .filter(p => !category || getCategory(p.name) === category);

  // 🛒 ADD CART
  const handleAddToCart = (p) => {
    if (!user) {
      alert("Login first 🔐");
      navigate("/login");
      return;
    }
    dispatch(addToCart(p));
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api.delete(`/products/${id}?role=${user.role}`);
      setProducts(prev => prev.filter(p => p.id !== id));
      alert("Deleted ✅");
    } catch {
      alert("Delete failed ❌");
    }
  };

  // ✏️ EDIT
  const handleEdit = async (p) => {
    const name = prompt("New name", p.name);
    const price = prompt("New price", p.price);
    const description = prompt("New description", p.description);

    if (!name || !price) return;

    try {
      const res = await api.put(
        `/products/${p.id}?role=${user.role}`,
        { name, price, description, image: p.image }
      );

      setProducts(prev =>
        prev.map(item => (item.id === p.id ? res.data : item))
      );

      alert("Updated ✅");
    } catch {
      alert("Update failed ❌");
    }
  };

  // 🔐 LOGOUT FIX (NO RELOAD)
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">
        <h1>ShopSphere 🛒</h1>

        <div>
          {!user ? (
            <>
              <Link to="/login"><button>Login</button></Link>
              <Link to="/signup"><button>Signup</button></Link>
            </>
          ) : (
            <button onClick={handleLogout}>Logout</button>
          )}

          {user && <Link to="/orders"><button>Orders</button></Link>}
          <Link to="/cart"><button>Cart</button></Link>

          {isAdmin && (
            <Link to="/add">
              <button>Add Product</button>
            </Link>
          )}
        </div>
      </div>

      {/* SEARCH */}
      <div className="search-bar">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="">All</option>
          <option value="low">Below ₹10k</option>
          <option value="mid">₹10k-₹50k</option>
          <option value="high">Above ₹50k</option>
        </select>

        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Audio">Audio</option>
          <option value="TV">TV</option>
          <option value="Camera">Camera</option>
          <option value="Watches">Watches</option>
          <option value="Bags">Bags</option>
        </select>
      </div>

      {/* PRODUCTS */}
      <div className="product-grid">
        {filteredProducts.map((p) => (
          <div className="card" key={p.id}>
            <img
              src={getImage(p.name)}
              alt={p.name}
              onError={(e) => (e.target.src = "/images/default.jpg")}
            />

            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="price">₹{p.price}</p>

            <div className="button-group">

              {/* USER */}
              {!isAdmin && (
                <>
                  <button onClick={() => handleAddToCart(p)}>
                    Add to Cart
                  </button>

                  <button
                    style={{ background: "green", color: "white" }}
                    onClick={() => {
                      if (!user) {
                        alert("Please login first 🔐");
                        navigate("/login");
                        return;
                      }

                      navigate("/buy", { state: { product: p } });
                    }}
                  >
                    Buy Now
                  </button>
                </>
              )}

              {/* ADMIN */}
              {isAdmin && (
                <>
                  <button
                    style={{ background: "blue", color: "white" }}
                    onClick={() => handleEdit(p)}
                  >
                    Edit ✏️
                  </button>

                  <button
                    style={{ background: "red", color: "white" }}
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete ❌
                  </button>
                </>
              )}

            </div>
          </div>
        ))}
      </div>
    </>
  );
}
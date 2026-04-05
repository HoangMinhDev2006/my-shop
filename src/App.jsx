import React, { useState, useEffect, useMemo } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [url]);

  return { data, loading };
};

const MainLayout = () => (
  <div className="app-container">
    <header className="navbar">
      <Link to="/" className="logo" style={{ textDecoration: "none" }}>
        Siuuuuuuuuuuuuu Shop
      </Link>
      <nav className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Products
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Contact
        </NavLink>
      </nav>
    </header>
    <main className="content">
      <Outlet />
    </main>
  </div>
);

const Home = () => (
  <div className="hero-section">
    <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
      Future Tech Store
    </h1>
    <p style={{ color: "var(--text-muted)" }}>
      Nơi hội tụ những sản phẩm công nghệ hàng đầu cho Dev.
    </p>
    <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
      <div className="stat-card">
        <b>10k+</b>
        <br />
        Khách hàng
      </div>
      <div className="stat-card">
        <b>24/7</b>
        <br />
        Hỗ trợ
      </div>
    </div>
    <Link to="/products" className="btn-primary">
      Mua sắm ngay
    </Link>
  </div>
);

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Cảm ơn Minh! Tin nhắn của bạn đã được gửi thành công.");
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
        Hãy để lại lời nhắn, mình sẽ phản hồi sớm nhất!
      </p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Tên của bạn" required />
        <input type="email" placeholder="Email" required />
        <textarea
          placeholder="Tin nhắn của bạn..."
          rows="5"
          required
        ></textarea>
        <button type="submit" className="btn-submit">
          Gửi tin nhắn
        </button>
      </form>
    </div>
  );
};

const ProductList = () => {
  const { data: products, loading } = useFetch(
    "https://fakestoreapi.com/products",
  );
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    const customItems = [
      ...products,
      {
        id: 999,
        title: "Exclusive Premium Watch (Custom)",
        price: 299.99,
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Sản phẩm giới hạn chỉ có tại cửa hàng chúng tôi.",
      },
    ];
    return customItems.filter((p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [products, searchTerm]);

  if (loading)
    return <div className="loader">Đang tải danh sách sản phẩm...</div>;

  return (
    <div>
      <div className="list-header">
        <h1>Danh sách sản phẩm</h1>
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          className="search-input"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="product-grid">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product-card">
            <div className="img-container">
              <img
                src={item.image}
                alt={`${item.title} - ${item.description}`}
              />
            </div>
            <h3>{item.title}</h3>
            <p className="price">${item.price}</p>
            <Link to={`/products/${item.id}`} className="detail-link">
              Xem chi tiết
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isCustom = id === "999";
  const { data: product, loading } = useFetch(
    isCustom ? null : `https://fakestoreapi.com/products/${id}`,
  );

  const displayProduct = isCustom
    ? {
        title: "Exclusive Premium Watch (Custom)",
        price: 299.99,
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description:
          "Đây là sản phẩm đặc biệt được thêm thủ công vào danh sách.",
      }
    : product;

  if (loading && !isCustom)
    return <div className="loader">Đang tải chi tiết...</div>;
  if (!displayProduct) return <h2>Không tìm thấy sản phẩm!</h2>;

  return (
    <div className="detail-container">
      <button onClick={() => navigate(-1)} className="btn-back">
        ← Quay lại
      </button>
      <div className="detail-content">
        <img
          src={displayProduct.image}
          alt={displayProduct.title || "Product Detail"}
        />
        <div className="info">
          <h1>{displayProduct.title}</h1>
          <p className="desc">{displayProduct.description}</p>
          <h2 className="price-detail">Giá: ${displayProduct.price}</h2>
          <button className="btn-add">Thêm vào giỏ hàng</button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route
            path="about"
            element={
              <div>
                <h1>About Us</h1>
                <p>WE SCAM</p>
              </div>
            }
          />
          <Route path="contact" element={<Contact />} />
          <Route path="products">
            <Route index element={<ProductList />} />
            <Route path=":id" element={<ProductDetail />} />
          </Route>
        </Route>
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

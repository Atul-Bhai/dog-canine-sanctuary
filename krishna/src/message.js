import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const isLoggedIn = !!user && localStorage.getItem("isLoggedIn") === "true";
  const isAdmin =
    String(user?.role || "").toLowerCase() === "admin" ||
    String(localStorage.getItem("userRole") || "").toLowerCase() === "admin" ||
    localStorage.getItem("isAdmin") === "true";

  const handleLogout = () => {
    localStorage.clear();
    setMenuOpen(false);
    navigate("/login", { replace: true });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/adoption?q=${encodeURIComponent(trimmed)}` : "/adoption");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Adoption", path: "/adoption" },
    { name: "Care", path: "/care" },
    { name: "24/7 Rescue", path: "/rescue" },
    { name: "Donate", path: "/donate" },
    { name: "Volunteer", path: "/volunteer" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="amz-header">
      <div className="amz-top-bar">
        <div className="amz-left-cluster">
          <Link
            to="/"
            className="amz-logo"
            onClick={() => setMenuOpen(false)}
          >
            <img src="/logo.jpeg" alt="Dog Canine Sanctuary" />
            <div>
              <div className="amz-logo-title">DogCanine</div>
              <div className="amz-logo-sub">.SANCTUARY</div>
            </div>
          </Link>

          <div className="amz-location">
            <span>📍 Rescue &amp; Adoption Hub</span>
            <strong>Surat, Gujarat 394210</strong>
          </div>
        </div>

        <form className="amz-search-form" onSubmit={handleSearchSubmit}>
          <span className="amz-search-tag">All Breeds</span>
          <input
            type="text"
            className="amz-search-input"
            placeholder="Search Labrador, Indie, Golden Retriever..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="amz-search-btn" title="Search">
            🔍
          </button>
        </form>

        <div className="amz-right-actions">
          {isLoggedIn ? (
            <>
              <div className="amz-action-box">
                <span>Hello, {user?.name?.split(" ")[0] || "Member"}</span>
                <strong>{isAdmin ? "Admin Account" : "Supporter"}</strong>
              </div>

              {isAdmin && (
                <Link
                  to="/admin"
                  className="amz-admin-pill"
                  onClick={() => setMenuOpen(false)}
                >
                  Admin ERP
                </Link>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="amz-logout-btn"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="amz-action-box"
                onClick={() => setMenuOpen(false)}
              >
                <span>Hello, Sign in</span>
                <strong>Account &amp; Adoption</strong>
              </Link>
              <Link
                to="/signup"
                className="amz-admin-pill"
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}

          <Link
            to="/donate"
            className="amz-donate-pill"
            onClick={() => setMenuOpen(false)}
          >
            Donate • ₹500
          </Link>

          <button
            type="button"
            className="amz-menu-toggle"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <div className={`amz-sub-bar ${menuOpen ? "open" : ""}`}>
        <div className="amz-sub-links">
          <div className="amz-nav-group">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`amz-sub-link ${
                  location.pathname === item.path ? "active" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="amz-helpline-badge">
            🚑 24/7 Rescue: +91 81401 89202
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
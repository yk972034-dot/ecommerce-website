import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount, searchTerm, setSearchTerm }) {

  return (
    <nav className="navbar">

      <div className="logo">
        <h2>Shop<span>Ease</span></h2>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">Products</Link></li>
      </ul>

      {/* Search Box */}
      <div className="search-box">

        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button type="button">
          Search
        </button>

      </div>

      <div className="nav-buttons">
        <Link to="/cart" className="cart-btn">
          🛒 Cart ({cartCount})
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
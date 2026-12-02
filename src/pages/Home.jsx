import "./Home.css";
import ProductCard from "../components/ProductCard";
import React, { useState } from "react";
import products from "../data/Product.js";

function Home({ onAddToCart, searchTerm }) {



  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter products according to search
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });



  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <h1>Discover Amazing Products</h1>

          <p>
            Shop your favorite products at the best prices.
            Enjoy shopping with ShopEase!
          </p>

          <button
            onClick={() => {
              document.getElementById("products").scrollIntoView({
                behavior: "smooth"
              });
            }}
          >
            Shop Now
          </button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800"
            alt="Shopping"
          />
        </div>

      </section>

      {/* Categories Section */}
      <section className="categories">

        <h2>Shop By Categories</h2>

        <div className="category-container">

          <div
            className="category-card"
            onClick={() => setSelectedCategory("Fashion")}
          >
            <span>👕</span>
            <h3>Fashion</h3>
          </div>

          <div className="category-card">
            <span>📱</span>
            <h3>Electronics</h3>
          </div>

          <div className="category-card">
            <span>⌚</span>
            <h3>Accessories</h3>
          </div>

          <div className="category-card">
            <span>👟</span>
            <h3>Footwear</h3>
          </div>

        </div>

      </section>
      <div className="category-filter">
        {["All", "Electronics", "Footwear", "Accessories", "Fashion"].map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Section */}
      <section className="products" id="products">

        <h2>
          {searchTerm
            ? `Search Results for "${searchTerm}"`
            : "Featured Products"}
        </h2>

        <div className="product-container">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />

            ))

          ) : (

            <p className="no-products">
              No products found!
            </p>

          )}

        </div>

      </section>

    </div>
  );
}

export default Home;
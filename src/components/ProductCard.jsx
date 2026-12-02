import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

      <Link to={`/product/${product.id}`} className="product-link">
        <img src={product.image} alt={product.name} />

        <div className="product-info">
          <h3>{product.name}</h3>
        </div>
      </Link>

      <div className="product-info">

        <p>⭐⭐⭐⭐⭐</p>

        <div className="price">
          <strong>₹{product.price}</strong>
          <del>₹{product.oldPrice}</del>
        </div>

        <button onClick={() => onAddToCart(product)}>
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
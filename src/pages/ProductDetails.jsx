import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails({ products, onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found!</h2>;
  }

  return (
    <div className="product-details">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-container">
        <img src={product.image} alt={product.name} />

        <div className="details-info">
          <h1>{product.name}</h1>

          <p className="rating">⭐ {product.rating} / 5</p>

          <h2>₹{product.price}</h2>

          <p className="old-price">
            ₹{product.oldPrice}
          </p>

          <p>Category: {product.category}</p>

          <p>
            This is a high-quality {product.name}.
            Perfect for everyday use.
          </p>

          <button onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
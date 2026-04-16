
import "./ProductCard.css";
import { useState } from "react";

export default function ProductCard({
  id,
  image,
  name,
  price,
  originalPrice,
  discount,
  rating,
  isBestSeller,
  brand,
  isWishlisted,
  isInCart,
  onAddToCart,
  onToggleWishlist,
}) {
  const [addedFeedback, setAddedFeedback] = useState(false);

  function handleAddToCart() {
    onAddToCart();
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  }

  return (
    <div className="product-card">
      {/* Discount Badge */}
      {discount && <span className="discount-badge">{discount}</span>}
      <button className={`wishlisted ${isWishlisted ? "active" : ""}`}
        onClick={onToggleWishlist}
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>


      {/* Product Image */}
      <div className="image-container">
        <img src={image} alt={name} className="product-image" />
      </div>

      {/* Content */}
      <div className="card-content">
        {brand && <span className="brand-tag">{brand}</span>}
        <h3 className="product-name">{name}</h3>

        {/* Rating */}
        <div className="rating">
          <span className="stars">{"★".repeat(Math.floor(rating))}
            {"✩".repeat(Math.floor(5 - rating))}
          </span>
          <span className="rating-value">{rating}</span>
          {isBestSeller && <span className="bestseller-tag">Best Seller</span>}
        </div>

        {/* Price */}
        <div className="price-row">
          <span className="price">₹{price.toLocaleString()}</span>
          {originalPrice && (
            <span className="original-price">₹{originalPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Button */}
        <button
          className={`add-btn ${addedFeedback ? "added" : ""} ${isInCart ? "in-cart" : ""}`}
          onClick={handleAddToCart}
        >
          {addedFeedback ? "✓ Added to Cart" : isInCart ? "🛒 Add More" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

import { Heart, ShoppingBag } from 'lucide-react'
import './ProductCard.css'

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount">
          {product.discount}% OFF
        </span>

        <button className="wishlist">
          <Heart size={19} />
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3>{product.name}</h3>

        <div className="product-price">
          <strong>₹{product.price}</strong>
          <del>₹{product.oldPrice}</del>
        </div>

        <button
          className="add-cart"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingBag size={17} />
          Add to Cart
        </button>
      </div>

    </div>
  )
}

export default ProductCard
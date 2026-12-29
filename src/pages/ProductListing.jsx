import { useState } from 'react'
import { ShoppingBag, SlidersHorizontal } from 'lucide-react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'
import './ProductListing.css'

function ProductListing({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Soft Toys',
    'Birthday Gifts',
    'Gift Boxes',
    'Gifts for Her',
    'Gift Hampers',
    'Stationery',
    'Anniversary'
  ]

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          product => product.category === selectedCategory
        )

  return (
    <section className="products-section" id="products">

      <div className="products-heading">
        <div>
          <span className="products-subtitle">OUR COLLECTION</span>
          <h2>Discover Our Gifts 🎁</h2>
          <p>Find something special for everyone.</p>
        </div>

        <ShoppingBag size={30} />
      </div>

      <div className="filter-section">
        <div className="filter-title">
          <SlidersHorizontal size={18} />
          <span>Categories</span>
        </div>

        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={
                selectedCategory === category ? 'active' : ''
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="products-count">
        Showing {filteredProducts.length} products
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

    </section>
  )
}

export default ProductListing
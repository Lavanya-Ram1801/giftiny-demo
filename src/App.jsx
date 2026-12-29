import { useState } from 'react'
import ProductListing from './pages/ProductListing'
import './App.css'

import {
  Menu,
  Search,
  ShoppingBag,
  Heart,
  Home,
  Grid3X3,
  ClipboardList,
  ChevronRight
} from 'lucide-react'

// SOUVENIRS
const souvenirs = [
  {
    name: 'CHENNAI THEMED FRIDGE MAGNETS',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38'
  },
  {
    name: 'BRASS MINIATURES',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61'
  },
  {
    name: 'PEN STANDS',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f'
  },
  {
    name: 'CITY THEMED FRIDGE MAGNETS',
    image: 'https://images.unsplash.com/photo-1513883049090-d0b7439799bf'
  }
]

// GIFTS FOR EVERYONE
const giftCategories = [
  {
    name: 'GIFTS FOR COUPLES',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300'
  },
  {
    name: 'GIFTS FOR HIM',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48'
  },
  {
    name: 'GIFT FOR HER',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f'
  },
  {
    name: 'GIFTS FOR FRIENDS',
    image: 'https://images.unsplash.com/photo-1513883049090-d0b7439799bf'
  },
  {
    name: 'GIFTS FOR KIDS',
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1'
  },
  {
    name: 'GIFTS FOR COLLEAGUES',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38'
  }
]

// SHOP BY OCCASION
const occasions = [
  {
    name: "VALENTINE'S DAY",
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7'
  },
  {
    name: 'BIRTHDAY GIFTS',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d'
  },
  {
    name: 'HOUSEWARMING',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0'
  },
  {
    name: 'ANNIVERSARY & WEDDING GIFTS',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552'
  },
  {
    name: 'BABY SHOWER GIFTS',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba'
  },
  {
    name: 'SEASONAL FESTIVAL GIFTS',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543'
  }
]

// TOYS
const toys = [
  {
  name: 'BOARD GAMES',
  image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'REMOTE CONTROL TOYS',
    image: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c'
  },
  {
    name: 'TOY CARS',
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f'
  },
  {
    name: 'PUZZLES',
    image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5'
  },
  {
    name: 'ACTION FIGURES',
    image: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81'
  },
  {
    name: 'SOFT TOYS & PLUSHIES',
    image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11'
  }
]

// STATIONERY
const stationery = [
  {
    name: 'NOTEBOOKS AND JOURNALS',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363'
  },
  {
    name: 'PENS & WRITING ESSENTIALS',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a'
  },
  {
    name: 'ART & CRAFT SUPPLIES',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f'
  },
  {
    name: 'DESK ORGANIZERS',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72'
  }
]

// FANZONE
const fanzone = [
  {
    name: 'DC',
    image: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81'
  },
  {
    name: 'HARRY POTTER',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23'
  },
  {
    name: 'ANIME',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477'
  },
  {
    name: 'MARVEL',
    image: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81'
  }
]

// REUSABLE CATEGORY SECTION
function CategorySection({ title, items }) {
  return (
    <section className="category-section">

      <div className="section-heading">
        <h2>{title}</h2>

        <a href="#products">
          View All <ChevronRight size={17} />
        </a>
      </div>

      <div className="category-grid">

        {items.map((item, index) => (

          <div className="category-card" key={index}>

            <div className="category-image">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
              />
            </div>

            <h3>{item.name}</h3>

          </div>

        ))}

      </div>

    </section>
  )
}

// MAIN APP
function App() {

  const [cart, setCart] = useState([])

  // ADD PRODUCT TO CART
  const handleAddToCart = (product) => {

    setCart((previousCart) => [
      ...previousCart,
      product
    ])

    alert(`${product.name} added to your basket!`)
  }

  return (

    <div className="app">

      {/* ANNOUNCEMENT BAR */}

      <div className="announcement">
        🎁 Free Shipping on Orders Above ₹499
      </div>


      {/* HEADER */}

      <header className="header">

        <button className="menu-btn">
          <Menu size={28} />
        </button>

        <div className="logo">

          <span>🎀</span>

          <h1>giftiny</h1>

          <small>QUIRKY GIFT SHOP</small>

        </div>

        <div className="header-actions">

          <Search />

          <Heart />

          <div className="header-cart">
            <ShoppingBag />

            {cart.length > 0 && (
              <span className="cart-badge">
                {cart.length}
              </span>
            )}

          </div>

        </div>

      </header>


      {/* HERO BANNER */}

      <section className="hero">

        <div className="hero-content">

          <span>MAKE EVERY MOMENT SPECIAL</span>

          <h2>
            Gifts That Bring<br />
            <strong>Happiness!</strong>
          </h2>

          <p>
            Discover beautiful gifts for every person
            and every occasion.
          </p>

          <button
            className="shop-btn"
            onClick={() =>
              document.getElementById('products')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Explore Gifts →
          </button>

        </div>

        <img
          src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48"
          alt="Beautiful gift collection"
        />

      </section>


      {/* MAIN CONTENT */}

      <main>

        {/* SOUVENIRS */}

        <CategorySection
          title="🎁 Souvenirs"
          items={souvenirs}
        />


        {/* GIFTS FOR EVERYONE */}

        <CategorySection
          title="💝 Gifts for Everyone"
          items={giftCategories}
        />


        {/* OCCASIONS */}

        <CategorySection
          title="🎂 Shop by Occasion"
          items={occasions}
        />


        {/* TOYS */}

        <CategorySection
          title="🧸 Toys"
          items={toys}
        />


        {/* STATIONERY */}

        <CategorySection
          title="✏️ Stationery"
          items={stationery}
        />


        {/* FANZONE */}

        <CategorySection
          title="✨ Fanzone & Characters"
          items={fanzone}
        />


        {/* PRODUCT LISTING */}

        <ProductListing
          onAddToCart={handleAddToCart}
        />

      </main>


      {/* BOTTOM NAVIGATION */}

      <nav className="bottom-nav">

        <div
          onClick={() => window.scrollTo({
            top: 0,
            behavior: 'smooth'
          })}
        >
          <Home />
          <span>Home</span>
        </div>

        <div
          onClick={() =>
            document.querySelector('.category-section')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          <Grid3X3 />
          <span>Category</span>
        </div>

        <div
          onClick={() =>
            document.getElementById('products')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          <Search />
          <span>Search</span>
        </div>

        <div>
          <ClipboardList />
          <span>Orders</span>
        </div>

        <div>
          <ShoppingBag />
          <span>Basket ({cart.length})</span>
        </div>

      </nav>


      {/* FOOTER */}

      <footer>

        <div className="footer-logo">
          🎀 giftiny
        </div>

        <p>
          Make every occasion memorable with Giftiny.
        </p>

        <p>
          © 2026 Giftiny. All rights reserved.
        </p>

      </footer>

    </div>

  )
}

export default App
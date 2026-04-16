
import ProductCard from "./components/ProductCard";
import products from "./data";
import "./App.css";
import { useState, useEffect } from "react";


function App() {

  const allBrands = [...new Set(products.map(p => p.brand))]
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
    }
  }, [isDarkMode]);


  function addToCart(product) {
    //check if cart item exists
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      //product is existed
      setCartItems(cartItems.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    }
    else {
      //product not there
      setCartItems([...cartItems, {
        ...product,
        quantity: 1
      }])
    }
  }

  function removeFromCart(productId) {
    setCartItems(cartItems.filter(item => item.id !== productId));
  }

  function updateQuantity(productId, delta) {
    setCartItems(cartItems.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta;
        return newQty <= 0 ? null : { ...item, quantity: newQty };
      }
      return item;
    }).filter(Boolean));
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)


  const cartTotal = cartItems.reduce((total, item) => total + (item.price) * (item.quantity), 0);




  //wishlist function

  function toggleWishlist(productId) {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  }


  //filter based on search and brand
  let filteredProducts = products.filter(
    product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesBrand = selectedBrand === "All" || product.brand === selectedBrand;
      return matchesSearch && matchesBrand;
    }
  )

  // Sort logic
  if (sortBy === "price-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "name") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.name.localeCompare(b.name));
  }


  // Cart & Wishlist drawer state
  const [showCart, setShowCart] = useState(false);
  const [showWishlistDrawer, setShowWishlistDrawer] = useState(false);

  // Get full wishlist product objects
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (

    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">◆</span>
            SmartTech Store
          </a>

          <ul className="nav-links">
            <li>
              <a href="#products" className="nav-link">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Deals
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                About
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button className="nav-btn primary">Shop Now</button>
            <button className="nav-btn">Sign In</button>

            <button
              className="nav-btn theme-toggle-btn"
              onClick={() => setIsDarkMode(!isDarkMode)}
              title={isDarkMode ? "click here to get light mode" : "click here for dark mode"}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {isDarkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              )}
            </button>

            <button
              className="nav-btn wishlist-nav-btn"
              onClick={() => setShowWishlistDrawer(!showWishlistDrawer)}
              title="Wishlist"
              style={{ display: 'flex', alignItems: 'center' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              <span className={`wishlist-count ${wishlist.length > 0 ? 'has-items' : ''}`}>
                {wishlist.length}
              </span>
            </button>

            <button
              className="nav-btn cart-nav-btn"
              onClick={() => setShowCart(!showCart)}
              title="Cart"
              style={{ display: 'flex', alignItems: 'center' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              <span className={`cart-count ${cartCount > 0 ? 'has-items' : ''}`}>
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </nav>

      {/* Wishlist Drawer */}
      {showWishlistDrawer && (
        <div className="cart-overlay" onClick={() => setShowWishlistDrawer(false)}>
          <div className="cart-drawer wishlist-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer-header wishlist-drawer-header">
              <h3 style={{display: 'flex', alignItems: 'center', gap: '8px'}}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg> Your Wishlist ({wishlist.length})</h3>
              <button className="cart-close-btn" onClick={() => setShowWishlistDrawer(false)}>✕</button>
            </div>
            {wishlistProducts.length === 0 ? (
              <div className="cart-empty">
                <span className="cart-empty-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </span>
                <p>Your wishlist is empty</p>
                <p className="cart-empty-sub">Save items you love for later</p>
              </div>
            ) : (
              <div className="cart-items-list">
                {wishlistProducts.map(item => (
                  <div key={item.id} className="cart-item wishlist-item">
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
                      <button
                        className="wishlist-move-to-cart"
                        style={{display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center'}}
                        onClick={() => { addToCart(item); toggleWishlist(item.id); }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg> Move to Cart
                      </button>
                    </div>
                    <button className="cart-item-remove" onClick={() => toggleWishlist(item.id)} title="Remove from wishlist">✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer-header">
              <h3 style={{display: 'flex', alignItems: 'center', gap: '8px'}}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg> Your Cart ({cartCount})</h3>
              <button className="cart-close-btn" onClick={() => setShowCart(false)}>✕</button>
            </div>
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <span className="cart-empty-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                </span>
                <p>Your cart is empty</p>
                <p className="cart-empty-sub">Add some products to get started</p>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                      <div className="cart-item-info">
                        <p className="cart-item-name">{item.name}</p>
                        <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
                        <div className="cart-qty-controls">
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>−</button>
                          <span className="qty-value">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>
                      <div className="cart-item-right">
                        <span className="cart-item-subtotal">₹{(item.price * item.quantity).toLocaleString()}</span>
                        <button className="cart-item-remove" onClick={() => removeFromCart(item.id)} title="Remove item">🗑</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-drawer-footer">
                  <p className="cart-total">Total: <strong>₹{cartTotal.toLocaleString()}</strong></p>
                  <button className="btn-primary checkout-btn">Checkout</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">New Arrivals 2025</p>
          <h1 className="hero-title">
            The Next Era of Tech
            <br />
            <span className="hero-highlight">Starts Now....</span>
          </h1>
          <p className="hero-description">
            Explore cutting-edge devices built for performance, innovation, and style. From high-end computers to the latest smartphones, everything you need is right here.
          </p>
          <div className="hero-cta">
            <a href="#products"><button className="btn-primary">Explore Products</button></a>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">200+</span>
            <span className="stat-label">Premium Products</span>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Customer Support</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section" id="products">
        <div className="section-header">
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-subtitle">
            Our most popular products loved by customers
          </p>
        </div>

        {/* Filter & Search Controls */}
        <div className="filter-bar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button className="search-clear" onClick={() => setSearchTerm("")}>✕</button>
            )}
          </div>

          <div className="filter-controls">
            <div className="filter-group">
              <label className="filter-label">Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Brands</option>
                {allBrands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="results-count">
          Showing {filteredProducts.length} of {products.length} products
          {selectedBrand !== "All" && <span className="active-filter"> • {selectedBrand}</span>}
          {searchTerm && <span className="active-filter"> • "{searchTerm}"</span>}
        </p>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                discount={product.discount}
                rating={product.rating}
                image={product.image}
                isBestSeller={product.isBestSeller}
                brand={product.brand}
                isWishlisted={wishlist.includes(product.id)}
                onAddToCart={() => addToCart(product)}
                onToggleWishlist={() => toggleWishlist(product.id)}
              />
            ))
          ) : (
            <div className="no-results">
              <span className="no-results-icon">🔎</span>
              <p>No products found</p>
              <button className="btn-secondary" onClick={() => { setSearchTerm(""); setSelectedBrand("All"); }}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 SmartTech Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

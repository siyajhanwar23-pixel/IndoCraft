import { useState, useEffect } from "react";
import "./App.css";
import Checkout from "./Checkout.jsx";
import AdminDashboard from "./AdminDashboard";

const initialProducts = [
  {
    id: 1,
    name: "Traditional Indian Decorative Art",
    category: "Handicrafts",
    price: 1299,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600",
    description:
      "Discover the charm of Indian decorative craftsmanship. This artistic home decor piece brings warmth, cultural inspiration and traditional elegance to your living space. A lovely choice for home decoration or gifting."
  },
  {
    id: 2,
    name: "Elegant Indian Ethnic Wear",
    category: "Clothing",
    price: 2499,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
    description:
      "Celebrate Indian fashion with elegant ethnic-inspired clothing. Combining traditional design influences with contemporary style, this collection is suitable for festive celebrations, cultural occasions and special gatherings."
  },
  {
    id: 3,
    name: "Traditional Statement Jewellery",
    category: "Jewellery",
    price: 899,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600",
    description:
      "Explore jewellery inspired by the beauty of Indian traditional designs. An elegant accessory to complement ethnic outfits, festive looks and special occasions."
  },
  {
    id: 4,
    name: "Handcrafted Indian Pottery",
    category: "Handicrafts",
    price: 699,
    image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600",
    description:
      "Bring artistic character into your home with pottery-inspired decor. Celebrating the creativity of traditional Indian craftsmanship, these designs add a distinctive handmade aesthetic to your collection."
  },
  {
    id: 5,
    name: "Contemporary Ethnic Collection",
    category: "Clothing",
    price: 1899,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop",
    description:
      "A blend of traditional Indian fashion inspiration and contemporary styling. Explore a versatile ethnic look for festive occasions, cultural celebrations and memorable moments."
  },
  {
    id: 6,
    name: "Elegant Traditional Earrings",
    category: "Jewellery",
    price: 499,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
    description:
      "Add an elegant finishing touch to your outfit with traditional-inspired earrings. Designed to complement both ethnic and contemporary styles."
  }
];

function App() {

  const [products, setProducts] = useState(() => {
  const savedProducts = localStorage.getItem("indocraft-products");

  if (savedProducts) {
    try {
      return JSON.parse(savedProducts);
    } catch (error) {
      console.error("Error loading products:", error);
      return initialProducts;
    }
  }

  return initialProducts;
});
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [showCheckout, setShowCheckout] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [market, setMarket] = useState("India");
  const [showAdmin, setShowAdmin] = useState(false);
  const [orders, setOrders] = useState(() => {
  const savedOrders = localStorage.getItem("indocraft-orders");
  return savedOrders ? JSON.parse(savedOrders) : [];
});
 // SAVE PRODUCTS IN LOCAL STORAGE
useEffect(() => {
  localStorage.setItem(
    "indocraft-products",
    JSON.stringify(products)
  );
}, [products]);

// SAVE ORDERS IN LOCAL STORAGE
useEffect(() => {
  localStorage.setItem(
    "indocraft-orders",
    JSON.stringify(orders)
  );
}, [orders]);

  // CURRENCY FORMATTING
  const formatPrice = (price) => {
    if (market === "India") {
      return `₹${price.toLocaleString("en-IN")}`;
    }

    return `$${(price / 83).toFixed(2)}`;
  };

  // ADD TO CART
  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart((previousCart) => [
        ...previousCart,
        { ...product, quantity: 1 }
      ]);
    }
  };

  // WISHLIST
  const toggleWishlist = (product) => {
    const alreadyAdded = wishlist.some(
      (item) => item.id === product.id
    );

    if (alreadyAdded) {
      setWishlist((previousWishlist) =>
        previousWishlist.filter(
          (item) => item.id !== product.id
        )
      );
    } else {
      setWishlist((previousWishlist) => [
        ...previousWishlist,
        product
      ]);
    }
  };

  const isWishlisted = (id) =>
    wishlist.some((item) => item.id === id);

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // CART TOTAL
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // CART COUNT
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
// ADMIN DASHBOARD
if (showAdmin) {
  return (
    
      <AdminDashboard
  onBack={() => setShowAdmin(false)}
  products={products}
  setProducts={setProducts}
  orders={orders}
  setOrders={setOrders}
/>
  );
}
  // CHECKOUT PAGE
  if (showCheckout) {
    return (
      <div className="app">
        <Checkout
          cart={cart}
          total={total}
          market={market}
          onBack={() => setShowCheckout(false)}
        onOrderComplete={(customerDetails) => {
  const newOrder = {
    id: "ORD-" + Date.now(),
    products: cart.map((item) => ({
      name: item.name,
      quantity: item.quantity,
    })),
    total: total,
    market: market,
    date: new Date().toLocaleString(),
    status: "Pending",

    customerName: customerDetails.fullName,
    customerEmail: customerDetails.email,
    customerPhone: customerDetails.phone,
    customerAddress: customerDetails.address,
    customerCity: customerDetails.city,
    customerState: customerDetails.state,
    customerZip: customerDetails.zip,
    customerCountry: customerDetails.country,
  };

  setOrders((previousOrders) => [
    ...previousOrders,
    newOrder,
  ]);

  setCart([]);
  setShowCheckout(false);
}}
        />
      </div>
    );
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">

       <div className="brand">
  <div className="brand-content">
    <img
      src="/indocraft-logo.png"
      alt="IndoCraft Logo"
      className="brand-logo"
    />

    <p className="brand-tagline">
      Bringing India's Artistry to the World.
    </p>
  </div>
</div>

        <nav>
          <a
            href="#home"
            onClick={() => setSelectedProduct(null)}
          >
            Home
          </a>

          <a
            href="#products"
            onClick={() => setSelectedProduct(null)}
          >
            Shop
          </a>

          <a
            href="#about"
            onClick={() => setSelectedProduct(null)}
          >
            About Us
          </a>

          <a
            href="#contact"
            onClick={() => setSelectedProduct(null)}
          >
            Contact
          </a>
         <button
  className="admin-nav-btn"
  onClick={() => {
    setSelectedProduct(null);
    setShowAdmin(true);
  }}
>
  Admin
</button>
        </nav>

        <div className="navbar-actions">

          {/* MARKET SELECTOR */}
          <div className="market-selector">
            <select
              value={market}
              onChange={(e) => setMarket(e.target.value)}
            >
              <option value="India">
                🇮🇳 India (INR ₹)
              </option>

              <option value="International">
                🌍 International (USD $)
              </option>
            </select>
          </div>

          {/* WISHLIST BUTTON */}
          <button
            className="wishlist-nav-button"
            onClick={() => {
              setSelectedProduct(null);

              setTimeout(() => {
                document.getElementById("wishlist")?.scrollIntoView({
                  behavior: "smooth"
                });
              }, 0);
            }}
          >
            ❤️ Wishlist ({wishlist.length})
          </button>

          {/* CART BUTTON */}
          <button
            className="cart-button"
            onClick={() => {
              setSelectedProduct(null);

              setTimeout(() => {
                document.getElementById("cart")?.scrollIntoView({
                  behavior: "smooth"
                });
              }, 0);
            }}
          >
            🛒 Cart ({cartCount})
          </button>

        </div>
      </header>

      {/* PRODUCT DETAILS */}
      {selectedProduct ? (

        <section className="product-details">

          <button
            className="back-button"
            onClick={() => setSelectedProduct(null)}
          >
            ← Back to Products
          </button>

          <div className="details-container">

            <div className="details-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="details-info">

              <small>{selectedProduct.category}</small>

              <h2>{selectedProduct.name}</h2>

              <h3>{formatPrice(selectedProduct.price)}</h3>

              <p>{selectedProduct.description}</p>

              <div className="details-buttons">

                <button
                  className="details-cart-button"
                  onClick={() => addToCart(selectedProduct)}
                >
                  Add to Cart +
                </button>

                <button
                  className="details-wishlist-button"
                  onClick={() => toggleWishlist(selectedProduct)}
                >
                  {isWishlisted(selectedProduct.id)
                    ? "♥ Remove from Wishlist"
                    : "♡ Add to Wishlist"}
                </button>

              </div>

              <div className="product-extra-info">
                <p>✓ Traditional Indian Collection</p>
                <p>✓ Carefully Selected Designs</p>
                <p>✓ Inspired by Indian Craftsmanship</p>
              </div>

            </div>
          </div>
        </section>

      ) : (

        <>

          {/* HERO SECTION */}
          <section className="hero" id="home">

            <div className="hero-content">

              <p className="tagline">
                MADE WITH LOVE IN INDIA
              </p>

              <h2>
                Welcome to <span>IndoCraft</span>
              </h2>

              <p>
                Discover the beauty of Indian traditions.
                Shop handcrafted treasures, elegant clothing
                and beautiful jewellery.
              </p>

              <a href="#products" className="shop-button">
                Explore Collection →
              </a>

            </div>
          </section>

          {/* FIRST PROMOTIONAL BANNER */}
          <section className="promo-banner handicraft-banner">

            <div className="promo-content">

              <span>THE ART OF INDIAN CRAFTSMANSHIP</span>

              <h2>Tradition, Crafted Beautifully.</h2>

              <p>
                Discover timeless handmade treasures
                inspired by India's rich heritage.
              </p>

              <a href="#products" className="promo-button">
                Explore Now →
              </a>

            </div>
          </section>

          {/* CATEGORIES */}
          <section className="categories">

            <h2>Explore Our Collections</h2>

            <p>Something special for everyone.</p>

            <div className="category-buttons">

              {["All", "Handicrafts", "Clothing", "Jewellery"].map(
                (item) => (
                  <button
                    key={item}
                    className={category === item ? "active" : ""}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                )
              )}

            </div>
          </section>

          {/* PRODUCTS */}
          <section className="products" id="products">

            <h2>Our Beautiful Collection</h2>

            <div className="search-container">

              <input
                type="text"
                placeholder="🔍 Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button onClick={() => setSearchTerm("")}>
                  Clear
                </button>
              )}

            </div>

            <div className="product-grid">

              {filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (

                  <div className="product-card" key={product.id}>

                    <div className="product-image-container">

                      <img
                        src={product.image}
                        alt={product.name}
                        onClick={() => setSelectedProduct(product)}
                        className="clickable-product-image"
                      />

                      <button
                        className={`wishlist-button ${
                          isWishlisted(product.id) ? "wishlisted" : ""
                        }`}
                        onClick={() => toggleWishlist(product)}
                      >
                        {isWishlisted(product.id) ? "♥" : "♡"}
                      </button>

                    </div>

                    <div className="product-info">

                      <small>{product.category}</small>

                      <h3
                        className="clickable-product-name"
                        onClick={() => setSelectedProduct(product)}
                      >
                        {product.name}
                      </h3>

                      <p>{formatPrice(product.price)}</p>

                      <button onClick={() => addToCart(product)}>
                        Add to Cart +
                      </button>

                      <button
                        className="view-details-button"
                        onClick={() => setSelectedProduct(product)}
                      >
                        View Details
                      </button>

                    </div>
                  </div>

                ))

              ) : (

                <p className="no-products">
                  No products found. Try another search!
                </p>

              )}

            </div>
          </section>

          {/* SECOND PROMOTIONAL BANNER */}
          <section className="promo-banner collection-banner">

            <div className="promo-content">

              <span>CURATED WITH LOVE</span>

              <h2>A Little Piece of India.</h2>

              <p>
                Bring home the beauty of Indian art,
                culture and tradition.
              </p>

              <a href="#products" className="promo-button">
                Discover More →
              </a>

            </div>
          </section>

          {/* WISHLIST */}
          <section className="wishlist-section" id="wishlist">

            <h2>❤️ My Wishlist</h2>

            {wishlist.length === 0 ? (

              <p>
                Your wishlist is empty. Add your favourite products!
              </p>

            ) : (

              <div className="product-grid">

                {wishlist.map((product) => (

                  <div className="product-card" key={product.id}>

                    <div className="product-image-container">

                      <img
                        src={product.image}
                        alt={product.name}
                        onClick={() => setSelectedProduct(product)}
                        className="clickable-product-image"
                      />

                    </div>

                    <div className="product-info">

                      <small>{product.category}</small>

                      <h3>{product.name}</h3>

                      <p>{formatPrice(product.price)}</p>

                      <button onClick={() => addToCart(product)}>
                        Add to Cart +
                      </button>

                      <button
                        className="view-details-button"
                        onClick={() => setSelectedProduct(product)}
                      >
                        View Details
                      </button>

                      <button
                        className="remove-wishlist-button"
                        onClick={() => toggleWishlist(product)}
                      >
                        Remove from Wishlist
                      </button>

                    </div>
                  </div>

                ))}

              </div>

            )}

          </section>

          {/* CART */}
          <section className="cart-section" id="cart">

            <h2>Your Shopping Cart 🛒</h2>

            {cart.length === 0 ? (

              <p>
                Your cart is empty. Explore our collection!
              </p>

            ) : (

              <>

                {cart.map((item) => (

                  <div className="cart-item" key={item.id}>

                    <span>{item.name}</span>

                    <span>{formatPrice(item.price)}</span>

                    <div className="quantity-buttons">

                      <button onClick={() => decreaseQuantity(item.id)}>
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => increaseQuantity(item.id)}>
                        +
                      </button>

                      <button onClick={() => removeFromCart(item.id)}>
                        Remove
                      </button>

                    </div>

                    <p>
                      Subtotal: {formatPrice(item.price * item.quantity)}
                    </p>

                  </div>

                ))}

                <h3>Total: {formatPrice(total)}</h3>

                <button
                  className="checkout-button"
                  onClick={() => setShowCheckout(true)}
                >
                  Proceed to Order
                </button>

              </>

            )}

          </section>

          {/* ABOUT */}
          <section className="about" id="about">

            <div className="about-content">

              <p className="about-tagline">OUR STORY</p>

              <h2>Preserving India's Timeless Artistry</h2>

              <p className="about-description">
                IndoCraft celebrates the beauty of Indian art, culture and
                craftsmanship. From traditional handicrafts to beautiful
                jewellery and clothing, we bring India's rich heritage
                closer to your everyday life.
              </p>

              <p className="about-highlight">
                Every creation has a story. Every craft carries a tradition.
              </p>

            </div>
          </section>

          {/* FOOTER */}
          <footer className="footer" id="contact">

            <div className="footer-content">

              <div className="footer-brand">

                <h2>IndoCraft<span>.</span></h2>

                <p>Bringing India's Artistry to the World.</p>

              </div>

              <div className="footer-contact">

                <h3>Get in Touch</h3>

                <p>Contact: your-email@gmail.com</p>

              </div>

            </div>

            <div className="footer-bottom">

              <p>© 2026 IndoCraft. All rights reserved.</p>

              <p>Made with love for Indian craftsmanship.</p>

            </div>

          </footer>

        </>

      )}

    </div>
  );
}

export default App;
 
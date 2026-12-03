import "./App.css";
import { useState, useEffect, createContext, useContext } from "react";
import {
  Link,
  NavLink,
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Orders from "./Pages/Orders";
import AdminDashboard from "./Pages/AdminDashboard";
const API_URL = import.meta.env.VITE_BACKEND_URL;
export const restaurantName = "Saffron & Soul";

const CartContext = createContext(null);

function useCart() {
  return useContext(CartContext);
}

export const foods = [
  {
    id: 1,
    name: "Paneer Tikka",
    category: "Starters",
    description: "Char-grilled paneer marinated in smoky tandoori spices.",
    price: 229,
    image: "/food-images/paneer-tikka.webp",
  },
  {
    id: 2,
    name: "Crispy Veg Spring Roll",
    category: "Starters",
    description: "Golden rolls packed with crunchy seasonal vegetables.",
    price: 149,
    image: "/food-images/spring-roll.webp",
  },
  {
    id: 3,
    name: "Chicken Tikka",
    category: "Starters",
    description:
      "Juicy boneless chicken roasted with a classic tandoori marinade.",
    price: 279,
    image: "/food-images/chicken-tikka.webp",
  },
  {
    id: 4,
    name: "Hara Bhara Kebab",
    category: "Starters",
    description: "A delicious mix of spinach, peas and fragrant Indian spices.",
    price: 179,
    image: "/food-images/hara-bhara-kebab.webp",
  },
  {
    id: 5,
    name: "Butter Chicken",
    category: "Main Course",
    description: "Tender chicken in a rich tomato, butter and cream gravy.",
    price: 329,
    image: "/food-images/butter-chicken.webp",
  },
  {
    id: 6,
    name: "Paneer Butter Masala",
    category: "Main Course",
    description: "Soft paneer cubes simmered in a silky makhani gravy.",
    price: 269,
    image: "/food-images/paneer-butter-masala.webp",
  },
  {
    id: 7,
    name: "Dal Makhani",
    category: "Main Course",
    description: "Slow-cooked black lentils finished with butter and cream.",
    price: 219,
    image: "/food-images/dal-makhani.webp",
  },
  {
    id: 8,
    name: "Kadai Chicken",
    category: "Main Course",
    description:
      "A bold North Indian curry with peppers and freshly ground spices.",
    price: 319,
    image: "/food-images/kadai-chicken.webp",
  },
  {
    id: 9,
    name: "Veg Dum Biryani",
    category: "Biryani & Rice",
    description:
      "Fragrant basmati rice layered with vegetables and aromatic masala.",
    price: 239,
    image: "/food-images/veg-dum-biryani.webp",
  },
  {
    id: 10,
    name: "Chicken Dum Biryani",
    category: "Biryani & Rice",
    description:
      "Dum-cooked basmati rice with tender chicken and whole spices.",
    price: 299,
    image: "/food-images/chicken-dum-biryani.webp",
  },
  {
    id: 11,
    name: "Jeera Rice",
    category: "Biryani & Rice",
    description: "Fluffy basmati rice tempered with cumin and ghee.",
    price: 139,
    image: "/food-images/jeera-rice.webp",
  },
  {
    id: 12,
    name: "Butter Naan",
    category: "Breads",
    description: "Soft tandoor-baked naan brushed with melted butter.",
    price: 49,
    image: "/food-images/butter-naan.webp",
  },
  {
    id: 13,
    name: "Garlic Naan",
    category: "Breads",
    description: "Freshly baked naan topped with garlic, coriander and butter.",
    price: 69,
    image: "/food-images/garlic-naan.webp",
  },
  {
    id: 14,
    name: "Tandoori Roti",
    category: "Breads",
    description: "Traditional whole-wheat roti cooked in a hot tandoor.",
    price: 35,
    image: "/food-images/tandoori-roti.webp",
  },
  {
    id: 15,
    name: "Masala Dosa",
    category: "South Indian",
    description: "Crisp dosa filled with spiced potato, served with chutneys.",
    price: 159,
    image: "/food-images/masala-dosa.webp",
  },
  {
    id: 16,
    name: "Idli Sambar",
    category: "South Indian",
    description: "Steamed soft idlis with warm sambar and coconut chutney.",
    price: 119,
    image: "/food-images/idli-sambar.webp",
  },
  {
    id: 17,
    name: "Gulab Jamun",
    category: "Desserts",
    description: "Warm milk-solid dumplings soaked in cardamom sugar syrup.",
    price: 99,
    image: "/food-images/gulab-jamun.webp",
  },
  {
    id: 18,
    name: "Rasmalai",
    category: "Desserts",
    description: "Soft chenna discs in chilled saffron and pistachio milk.",
    price: 129,
    image: "/food-images/rasmalai.webp",
  },
  {
    id: 19,
    name: "Mango Lassi",
    category: "Drinks",
    description:
      "A cooling blend of ripe mango, yoghurt and a hint of cardamom.",
    price: 109,
    image: "/food-images/mango-lassi.webp",
  },
  {
    id: 20,
    name: "Masala Chaas",
    category: "Drinks",
    description: "Refreshing salted buttermilk with roasted cumin and mint.",
    price: 69,
    image: "/food-images/masala-chaas.webp",
  },
];

const hours = [
  ["Monday", "11:00 AM – 10:00 PM"],
  ["Tuesday", "11:00 AM – 10:00 PM"],
  ["Wednesday", "11:00 AM – 10:00 PM"],
  ["Thursday", "11:00 AM – 10:00 PM"],
  ["Friday", "11:00 AM – 10:30 PM"],
  ["Saturday", "10:00 AM – 10:30 PM"],
  ["Sunday", "10:00 AM – 10:00 PM"],
];

// Fetch menu data from backend
function useMenuItems() {
  const [menuItems, setMenuItems] = useState(foods);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/menu`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load menu");
        return response.json();
      })
      .then((data) => {
        setMenuItems(data);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { menuItems, loading, error };
}

// Navbar
export function Navbar() {
  const navigate = useNavigate();
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  let currentUser = null;
  try {
    currentUser = JSON.parse(
      localStorage.getItem("saffronSoulCurrentUser") || "null",
    );
  } catch {
    currentUser = null;
  }

  function logout() {
    localStorage.removeItem("saffronSoulCurrentUser");
    localStorage.removeItem("saffronSoulToken");
    navigate("/");
    window.location.reload();
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-mark">S</span>
        <span>
          Saffron <b>& Soul</b>
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/menu">Our Menu</NavLink>
        <NavLink to="/hours">Working Hours</NavLink>
        <NavLink className="nav-order" to="/orders">
          My Orders
        </NavLink>
        <NavLink className="cart-nav" to="/cart">
          🛒 Cart <span className="cart-count">{cartCount}</span>
        </NavLink>
      </nav>

      <div className="navbar-actions">
        {currentUser ? (
          <>
            {currentUser.role === "admin" && (
              <NavLink className="profile-nav" to="/admin">
                Admin Panel
              </NavLink>
            )}
            <NavLink className="profile-nav" to="/profile">
              Profile
            </NavLink>
            <button className="logout-nav" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink className="login-nav" to="/login">
            Login
          </NavLink>
        )}
      </div>
    </header>
  );
}

// Footer
function Footer() {
  return (
    <footer>
      <div>
        <Link to="/" className="footer-brand">
          Saffron & Soul
        </Link>
        <p>Indian soul. Fresh flavours. Moments worth sharing.</p>
      </div>
      <div className="footer-links">
        <Link to="/about">Our story</Link>
        <Link to="/menu">Explore menu</Link>
        <Link to="/hours">Working hours</Link>
        <Link to="/orders">My orders</Link>
        <Link to="/cart">My cart</Link>
      </div>
      <small>© 2026 Saffron & Soul. Crafted with warmth.</small>
    </footer>
  );
}

// Food card
function FoodCard({ food }) {
  const { addToCart, cart } = useCart();
  const foodId = food._id || food.id;
  const cartItem = cart.find((item) => (item._id || item.id) === foodId);

  return (
    <article className="food-card">
      <div className="food-image">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/food-images/paneer-tikka.webp";
          }}
        />
        <span>{food.category}</span>
      </div>

      <div className="food-info">
        <h3>{food.name}</h3>
        <p>{food.description}</p>
        <div className="food-bottom">
          <strong>₹{food.price}</strong>
          <button onClick={() => addToCart(food)}>
            {cartItem ? `Added (${cartItem.quantity}) +` : "Add to cart ＋"}
          </button>
        </div>
      </div>
    </article>
  );
}

// Home page
function Home() {
  const { menuItems, loading, error } = useMenuItems();

  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">A TABLE FULL OF INDIAN FLAVOUR</p>
            <h1>
              Rooted in tradition.
              <br />
              <em>Made for today.</em>
            </h1>
            <p>
              From the first sizzle of the tandoor to the last spoon of dessert,
              discover Indian favourites made fresh and served with heart.
            </p>
            <Link className="primary-button" to="/menu">
              Explore our menu <span>↗</span>
            </Link>
          </div>
          <div className="hero-note">
            <span>FRESH DAILY</span>
            <b>Authentic flavours · Warm hospitality</b>
          </div>
        </section>

        <section className="home-intro">
          <p className="eyebrow">WELCOME TO SAFFRON & SOUL</p>
          <h2>
            Every meal has a story.
            <br />
            <em>Make yours delicious.</em>
          </h2>
          <p>
            We bring the comfort of Indian home-style cooking and the joy of
            dining out together. Expect familiar favourites, thoughtful
            ingredients and a little extra love in every plate.
          </p>
          <Link className="text-link" to="/about">
            Discover our story →
          </Link>
        </section>

        <section className="section menu-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">LOVED BY OUR GUESTS</p>
              <h2>Signature favourites</h2>
            </div>
            <Link className="text-link" to="/menu">
              See the full menu →
            </Link>
          </div>

          <div className="food-grid">
            {loading ? (
              <p>Loading favourites...</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              menuItems
                .slice(0, 4)
                .map((food) => (
                  <FoodCard key={food._id || food.id} food={food} />
                ))
            )}
          </div>
        </section>

        <section className="visit-strip">
          <div>
            <p className="eyebrow">GOOD FOOD, EVERY DAY</p>
            <h2>
              Your table is
              <br />
              waiting for you.
            </h2>
          </div>
          <Link className="primary-button" to="/hours">
            Plan your visit ↗
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}

// About page
function About() {
  return (
    <>
      <Navbar />
      <main className="inner-page">
        <section className="page-hero about-hero">
          <p className="eyebrow">OUR STORY · OUR ROOTS</p>
          <h1>
            Indian flavours.
            <br />A feeling of <em>belonging.</em>
          </h1>
          <p>
            At Saffron & Soul, we believe the best meals do more than fill a
            plate — they bring people closer.
          </p>
        </section>

        <section className="story-layout">
          <div className="story-photo">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000"
              alt="Welcoming restaurant dining space"
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">A PLACE AT OUR TABLE</p>
            <h2>
              Inspired by India.
              <br />
              <em>Made with heart.</em>
            </h2>
            <p>
              Our story begins with the flavours we grew up loving: the aroma of
              spices blooming in a pan, fresh breads coming out of the tandoor,
              and a table where there is always room for one more.
            </p>
            <p>
              We created Saffron & Soul to share that feeling. Our kitchen
              celebrates the diversity of Indian food, from comforting dals and
              fragrant biryanis to crisp South Indian favourites and little
              moments of sweetness.
            </p>
            <p>
              We keep things simple: thoughtful ingredients, food prepared with
              care, generous hospitality and a welcoming space for families,
              friends and solo diners alike.
            </p>
            <div className="values">
              <div>
                <b>Honest ingredients</b>
                <span>
                  Fresh choices and flavours that speak for themselves.
                </span>
              </div>
              <div>
                <b>Tradition with a touch</b>
                <span>Beloved recipes, cooked fresh for today.</span>
              </div>
              <div>
                <b>Hospitality from the heart</b>
                <span>Every guest is welcomed like family.</span>
              </div>
            </div>
          </div>
        </section>
        <section className="quote-band">
          <p>“Good food is the beginning of a beautiful gathering.”</p>
          <span>— The Saffron & Soul kitchen</span>
        </section>
      </main>
      <Footer />
    </>
  );
}

// Menu page
function Menu() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { menuItems, loading, error } = useMenuItems();

  const categories = [
    "All",
    ...new Set(menuItems.map((food) => food.category)),
  ];

  const visible =
    category === "All"
      ? menuItems
      : menuItems.filter((food) => food.category === category);

  const filteredFoods = visible.filter((food) =>
    (food.name + " " + food.description + " " + food.category)
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />
      <main className="inner-page">
        <section className="page-hero menu-hero">
          <p className="eyebrow">STRAIGHT FROM OUR KITCHEN</p>
          <h1>
            Flavours to
            <br />
            <em>fall for.</em>
          </h1>
          <p>
            Explore Indian classics, tandoor favourites, comforting mains and
            something sweet.
          </p>
        </section>

        <section className="section menu-section full-menu">
          <div className="menu-topline">
            <div>
              <p className="eyebrow">MADE FRESH · SERVED WITH LOVE</p>
              <h2>Our menu</h2>
            </div>
            <span>{filteredFoods.length} delicious choices</span>
          </div>

          <div className="menu-search">
            <span>⌕</span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes, biryani, paneer, desserts..."
              aria-label="Search menu"
            />
            <button type="button" onClick={() => setSearch("")}>
              Clear
            </button>
          </div>

          {!loading && !error && (
            <div className="category-tabs">
              {categories.map((c) => (
                <button
                  key={c}
                  className={category === c ? "active" : ""}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <p>Loading menu...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <>
              <div className="food-grid">
                {filteredFoods.map((food) => (
                  <FoodCard key={food._id || food.id} food={food} />
                ))}
              </div>
              {filteredFoods.length === 0 && (
                <p className="no-results">
                  No dishes found. Try another search.
                </p>
              )}
            </>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

// Cart page

function CartPage() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function updateQuantity(foodId, change) {
    setCart((previousCart) =>
      previousCart
        .map((item) => {
          if (String(item._id || item.id) !== String(foodId)) {
            return item;
          }

          return {
            ...item,
            quantity: item.quantity + change,
          };
        })
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(foodId) {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => String(item._id || item.id) !== String(foodId),
      ),
    );
  }

  async function checkout(e) {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("saffronSoulToken");

    if (!token) {
      setMessage("Please login first to continue.");
      return;
    }

    if (cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (address.trim().length < 5) {
      setMessage("Please enter a valid delivery address.");
      return;
    }

    const orderItems = cart.map((item) => ({
      foodId: item._id || item.id,
      quantity: item.quantity,
    }));

    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mobile: mobile.trim(),
          deliveryAddress: address.trim(),
          items: orderItems,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Unable to place your order.");
      }

      setCart([]);
      setMessage("Your order has been placed successfully!");

      navigate("/orders", { replace: true });
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="inner-page cart-page">
        <section className="page-hero cart-hero">
          <p className="eyebrow">YOUR FOOD SELECTION</p>
          <h1>
            Your shopping
            <br />
            <em>cart.</em>
          </h1>
          <p>Review your favourites before moving to checkout.</p>
        </section>

        <section className="cart-layout">
          <div className="cart-items-panel">
            <div className="cart-heading">
              <div>
                <p className="eyebrow">READY WHEN YOU ARE</p>
                <h2>Your items ({itemCount})</h2>
              </div>

              {cart.length > 0 && (
                <button
                  className="clear-cart-button"
                  onClick={() => setCart([])}
                  type="button"
                >
                  Clear cart
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <div className="empty-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any delicious food yet.</p>
                <Link to="/menu" className="primary-button">
                  Explore the menu →
                </Link>
              </div>
            ) : (
              <div className="cart-list">
                {cart.map((item) => {
                  const foodId = item._id || item.id;

                  return (
                    <article className="cart-item" key={foodId}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <span>{item.category}</span>
                        <h3>{item.name}</h3>
                        <strong>₹{item.price} each</strong>

                        <button
                          className="remove-item"
                          type="button"
                          onClick={() => removeItem(foodId)}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="cart-item-controls">
                        <div className="quantity-control">
                          <button
                            type="button"
                            onClick={() => updateQuantity(foodId, -1)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            −
                          </button>

                          <strong>{item.quantity}</strong>

                          <button
                            type="button"
                            onClick={() => updateQuantity(foodId, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            ＋
                          </button>
                        </div>

                        <b className="cart-item-total">
                          ₹{item.price * item.quantity}
                        </b>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {cart.length > 0 && (
              <Link to="/menu" className="continue-shopping">
                ← Continue shopping
              </Link>
            )}
          </div>

          <aside className="cart-checkout">
            <p className="eyebrow">ORDER SUMMARY</p>
            <h2>Checkout</h2>

            <div className="cart-summary-row">
              <span>Items ({itemCount})</span>
              <strong>₹{total}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Delivery</span>
              <strong>To be confirmed</strong>
            </div>

            <div className="cart-grand-total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>

            <form onSubmit={checkout}>
              <label>Mobile number</label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                pattern="[0-9]{10}"
                maxLength={10}
                required
                placeholder="10-digit mobile number"
              />

              <label>Delivery address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                minLength={5}
                maxLength={500}
                placeholder="House no., street, area and city"
              />

              <button
                className="submit-button"
                type="submit"
                disabled={cart.length === 0 || submitting}
              >
                {submitting ? "Placing your order..." : "Place order →"}
              </button>
            </form>

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

            <small className="form-hint">
              Your order total is calculated securely by our server.
            </small>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}

// Working hours page
function Hours() {
  return (
    <>
      <Navbar />
      <main className="inner-page">
        <section className="page-hero hours-hero">
          <p className="eyebrow">COME WHENEVER CRAVINGS CALL</p>
          <h1>
            We’re serving
            <br />
            <em>something lovely.</em>
          </h1>
          <p>
            Drop in for lunch, dinner or a little treat. Here are our regular
            opening hours.
          </p>
        </section>

        <section className="hours-layout">
          <div className="hours-card">
            <p className="eyebrow">WEEKLY OPENING TIMETABLE</p>
            <h2>When we're open</h2>
            <div className="hours-table">
              {hours.map(([day, time], i) => (
                <div className="hours-row" key={day}>
                  <b>{day}</b>
                  <span>{time}</span>
                  <small>{i === 5 || i === 6 ? "Weekend" : "Open"}</small>
                </div>
              ))}
            </div>
            <div className="hours-footnote">
              Hours shown are regular schedule and may change on public holidays
              or special occasions.
            </div>
          </div>

          <div className="hours-aside">
            <div className="hours-icon">✦</div>
            <p className="eyebrow">SAVE A SEAT</p>
            <h2>
              Come hungry.
              <br />
              <em>Leave happy.</em>
            </h2>
            <p>
              Bring your favourite people, find a new favourite dish and make
              yourself at home.
            </p>
            <Link to="/menu" className="primary-button">
              Explore the menu ↗
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

// Login and Register
function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setMessage("");

    if (isRegister && form.password !== form.confirm) {
      setMessage("Passwords do not match.");
      return;
    }

    if (form.password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const email = form.email.trim().toLowerCase();

      if (isRegister) {
        const registerResponse = await fetch(
          `${API_URL}/api/auth/register`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: form.name.trim(),
              email,
              password: form.password,
            }),
          },
        );

        const registerData = await registerResponse.json();
        if (!registerResponse.ok) {
          throw new Error(registerData.message || "Registration failed.");
        }
      }

      const loginResponse = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password: form.password }),
        },
      );

      const loginData = await loginResponse.json();
      if (!loginResponse.ok) {
        throw new Error(loginData.message || "Login failed.");
      }

      localStorage.setItem("saffronSoulToken", loginData.token);
      localStorage.setItem(
        "saffronSoulCurrentUser",
        JSON.stringify(loginData.user),
      );

      setMessage(
        isRegister ? "Account created successfully!" : "Welcome back!",
      );
      setTimeout(() => navigate("/"), 700);
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="auth-page">
        <section className="auth-card">
          <p className="eyebrow">
            {isRegister ? "JOIN OUR TABLE" : "WELCOME BACK"}
          </p>
          <h1>
            {isRegister ? "Create your account" : "Sign in to your account"}
          </h1>
          <p className="auth-lead">
            {isRegister
              ? "Save your details and make ordering your favourites easier."
              : "Sign in to continue your Saffron & Soul experience."}
          </p>

          <form onSubmit={submit}>
            {isRegister && (
              <>
                <label>Full name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Your name"
                />
              </>
            )}

            <label>Email address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              placeholder="you@example.com"
            />

            <label>Password</label>
            <input
              type="password"
              minLength="6"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              placeholder="At least 6 characters"
            />

            {isRegister && (
              <>
                <label>Confirm password</label>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={(e) =>
                    setForm({ ...form, confirm: e.target.value })
                  }
                  required
                  placeholder="Re-enter password"
                />
              </>
            )}

            <button
              className="submit-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Please wait..."
                : isRegister
                  ? "Create account →"
                  : "Login →"}
            </button>

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}
          </form>

          <p className="auth-switch">
            {isRegister
              ? "Already have an account? "
              : "Don’t have an account? "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Login" : "Register here"}
            </Link>
          </p>
          <small className="auth-note">
            Your account is securely authenticated through our backend.
          </small>
        </section>
      </main>
      <Footer />
    </>
  );
}

// Profile page
function Profile() {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("saffronSoulCurrentUser") || "null");
  } catch {
    user = null;
  }

  const navigate = useNavigate();

  if (!user) {
    return (
      <>
        <Navbar />
        <main className="auth-page">
          <section className="auth-card">
            <h1>Please login</h1>
            <p className="auth-lead">Login to view your profile.</p>
            <button
              className="submit-button"
              onClick={() => navigate("/login")}
            >
              Login →
            </button>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="auth-page">
        <section className="auth-card profile-card">
          <p className="eyebrow">YOUR SAFFRON & SOUL ACCOUNT</p>
          <div className="profile-avatar">
            {user.name?.charAt(0)?.toUpperCase()}
          </div>
          <h1>{user.name}</h1>
          <p className="auth-lead">Your profile details</p>
          <div className="profile-detail">
            <span>Full name</span>
            <strong>{user.name}</strong>
          </div>
          <div className="profile-detail">
            <span>Email address</span>
            <strong>{user.email}</strong>
          </div>
          <Link className="primary-button profile-orders" to="/orders">
            View my orders →
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
function AdminRoute({ children }) {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("saffronSoulCurrentUser") || "null");
  } catch {
    user = null;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
// Main App
export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("saffronSoulCart") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("saffronSoulCart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(food) {
    const foodId = food._id || food.id;

    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => (item._id || item.id) === foodId,
      );

      if (existingItem) {
        return previousCart.map((item) =>
          (item._id || item.id) === foodId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...previousCart, { ...food, quantity: 1 }];
    });
  }

  return (
    <BrowserRouter>
      <CartContext.Provider value={{ cart, setCart, addToCart }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/hours" element={<Hours />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<Orders />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </CartContext.Provider>
    </BrowserRouter>
  );
}

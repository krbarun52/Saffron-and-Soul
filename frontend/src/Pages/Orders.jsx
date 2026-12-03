
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Navbar, restaurantName } from "../App";
import "../App.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrders() {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem("saffronSoulCurrentUser") || "null"
        );

        const token = localStorage.getItem("saffronSoulToken");

        setCurrentUser(savedUser);

        if (!savedUser || !token) {
          setLoading(false);
          return;
        }

        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/orders`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load orders.");
        }

        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />

      <main className="orders-page">
        <section className="page-hero orders-hero">
          <p className="eyebrow">YOUR TABLE, YOUR ORDER</p>
          <h1>
            A little taste
            <br />
            of <em>happiness.</em>
          </h1>
          <p>All the details of your orders, together in one place.</p>
        </section>

        <section className="order-wrap">
          {!currentUser ? (
            <div className="order-empty">
              <p className="eyebrow">ACCOUNT REQUIRED</p>
              <h2>Please login to view your orders.</h2>
              <Link className="primary-button" to="/login">
                Login →
              </Link>
            </div>
          ) : loading ? (
            <div className="order-empty">
              <h2>Loading your orders...</h2>
            </div>
          ) : error ? (
            <div className="order-empty">
              <h2>Unable to load orders.</h2>
              <p>{error}</p>
            </div>
          ) : orders.length > 0 ? (
            <div className="order-summary">
              <div className="order-success">✓</div>
              <p className="eyebrow">YOUR ORDER HISTORY</p>
              <h2>Thank you, {currentUser.name}!</h2>
              <p className="order-lead">
                Here are all the orders placed through your account.
              </p>

              {orders.map((order) => {
                const hasMultipleItems =
                  Array.isArray(order.items) && order.items.length > 0;

                const totalQuantity = hasMultipleItems
                  ? order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    )
                  : order.quantity;

                return (
                  <div className="order-ticket" key={order._id}>
                    <div className="ticket-head">
                      <span>{restaurantName}</span>
                      <small>{order.status || "Pending"}</small>
                    </div>

                    {hasMultipleItems ? (
                      <div className="order-food-section">
                        <h3>Order items</h3>

                        {order.items.map((item, index) => (
                          <div
                            className="order-food-item"
                            key={`${order._id}-${index}`}
                          >
                            <div className="order-food-info">
                              <b>{item.foodName}</b>
                              <span>
                                ₹{item.price} × {item.quantity}
                              </span>
                            </div>

                            <strong>₹{item.subtotal}</strong>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="order-detail">
                        <span>Selected dish</span>
                        <b>{order.foodItem}</b>
                      </div>
                    )}

                    <div className="order-detail">
                      <span>Customer name</span>
                      <b>{order.customerName}</b>
                    </div>

                    <div className="order-detail">
                      <span>Mobile number</span>
                      <b>{order.mobile}</b>
                    </div>

                    <div className="order-detail">
                      <span>Total quantity</span>
                      <b>{totalQuantity} plate(s)</b>
                    </div>

                    <div className="order-detail">
                      <span>Delivery address</span>
                      <b>{order.deliveryAddress}</b>
                    </div>

                    <div className="order-total">
                      <span>Total amount</span>
                      <b>₹{order.totalAmount}</b>
                    </div>

                    <small>
                      Order date:{" "}
                      {new Date(order.createdAt).toLocaleString()}
                    </small>
                  </div>
                );
              })}

              <div className="order-actions">
                <Link className="primary-button" to="/menu">
                  Add more items ↗
                </Link>
              </div>
            </div>
          ) : (
            <div className="order-empty">
              <div className="empty-icon">♨</div>
              <p className="eyebrow">YOUR ORDER LIST IS EMPTY</p>
              <h2>
                Your next favourite
                <br />
                <em>is waiting.</em>
              </h2>
              <p>
                Explore our kitchen's Indian favourites and add something
                delicious to your order.
              </p>
              <Link className="primary-button" to="/menu">
                Explore the menu ↗
              </Link>
            </div>
          )}
        </section>
      </main>

      <footer>
        <div>
          <Link to="/" className="footer-brand">
            {restaurantName}
          </Link>
          <p>Indian soul. Fresh flavours. Moments worth sharing.</p>
        </div>

        <div className="footer-links">
          <Link to="/about">Our story</Link>
          <Link to="/menu">Explore menu</Link>
          <Link to="/hours">Working hours</Link>
        </div>

        <small>© 2026 {restaurantName}. Crafted with warmth.</small>
      </footer>
    </>
  );
}

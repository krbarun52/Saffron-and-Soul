import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api`;;

const statuses = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Delivered",
  "Cancelled",
];

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const token = localStorage.getItem("saffronSoulToken");

  async function fetchOrders() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/admin/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load orders.");
      }

      setOrders(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  async function updateStatus(orderId, status) {
    try {
      setUpdatingId(orderId);
      setError("");

      const response = await fetch(
        `${API_URL}/admin/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed.");
      }

      setOrders((previous) =>
        previous.map((order) =>
          order._id === orderId
            ? { ...order, status: data.order.status }
            : order,
        ),
      );
    } catch (err) {
      setError(err.message || "Unable to update status.");
    } finally {
      setUpdatingId("");
    }
  }

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (order) => order.status === "Pending",
  ).length;
  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  ).length;

  return (
    <main className="inner-page admin-page">
      <section className="page-hero">
        <p className="eyebrow">SAFFRON & SOUL · MANAGEMENT</p>
        <h1>
          Admin <em>Dashboard.</em>
        </h1>
        <p>Manage customer orders and keep track of every delivery.</p>
        <Link to="/" className="text-link">
          ← Back to website
        </Link>
      </section>

      <section className="section admin-content">
        <div className="admin-heading">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h2>Order management</h2>
          </div>

          <button
            className="primary-button"
            onClick={fetchOrders}
            disabled={loading}
          >
            {loading ? "Loading..." : "Refresh orders ↻"}
          </button>
        </div>

        <div className="admin-stats">
          <div className="admin-stat">
            <span>Total orders</span>
            <strong>{totalOrders}</strong>
          </div>
          <div className="admin-stat">
            <span>Pending orders</span>
            <strong>{pendingOrders}</strong>
          </div>
          <div className="admin-stat">
            <span>Delivered orders</span>
            <strong>{deliveredOrders}</strong>
          </div>
        </div>

        {error && (
          <p className="auth-message" role="alert">
            {error}
          </p>
        )}

        {loading ? (
          <p>Loading customer orders...</p>
        ) : orders.length === 0 && !error ? (
          <div className="cart-empty">
            <h2>No orders yet</h2>
            <p>Customer orders will appear here.</p>
          </div>
        ) : (
          <div className="admin-orders">
            {orders.map((order) => (
              <article className="admin-order-card" key={order._id}>
                <div className="admin-order-top">
                  <div>
                    <span className="eyebrow">ORDER ID</span>
                    <h3>#{order._id.slice(-8).toUpperCase()}</h3>
                  </div>
                  <span
                    className={`order-status ${order.status?.toLowerCase()}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="admin-order-details">
                  <p>
                    <strong>Customer:</strong>{" "}
                    {order.customerName || order.user?.name || "Customer"}
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    {order.user?.email || "Not available"}
                  </p>
                  <p>
                    <strong>Mobile:</strong> {order.mobile}
                  </p>
                  <p>
                    <strong>Address:</strong> {order.deliveryAddress}
                  </p>
                </div>

                <div className="admin-order-items">
                  <strong>Items ordered</strong>
                  {(order.items || []).map((item, index) => (
                    <div key={item._id || index}>
                      <span>
                        {item.foodName} × {item.quantity}
                      </span>
                      <span>₹{item.subtotal}</span>
                    </div>
                  ))}
                </div>

                <div className="admin-order-bottom">
                  <div>
                    <span>Total amount</span>
                    <strong>
                      ₹{order.totalAmount ?? order.totalPrice ?? 0}
                    </strong>
                  </div>

                  <label>
                    Update status
                    <select
                      value={order.status || "Pending"}
                      disabled={updatingId === order._id}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

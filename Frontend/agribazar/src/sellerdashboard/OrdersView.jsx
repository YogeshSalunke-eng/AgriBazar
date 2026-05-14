import React from 'react'
import "./SellerDashboard.css";
import { useState } from 'react';
const OrdersView = () => {
  const [orders, setOrders] = useState(ORDERS_DATA);
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");

  const statusOptions = ["all", "processing", "shipped", "delivered", "cancelled"];

  const filtered = orders.filter(o =>
    (filterStatus === "all" || o.status === filterStatus) &&
    (o.buyer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase()))
  );

  const updateStatus = (id, status) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));

  const counts = statusOptions.reduce((acc, s) => {
    acc[s] = s === "all" ? orders.length : orders.filter(o => o.status === s).length;
    return acc;
  }, {});

  return (
    <div className="view-orders">
      <div className="orders-toolbar">
        <div className="search-box">
          <span>🔍</span>
          <input placeholder="Search by buyer or order ID..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="status-filters">
          {statusOptions.map(s => (
            <button key={s} className={`status-filter-btn ${filterStatus === s ? "active" : ""} ${s}`} onClick={() => setFilterStatus(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)} <span className="sf-count">{counts[s]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="orders-list">
        {filtered.map(order => (
          <div className="order-card" key={order.id}>
            <div className="oc-left">
              <div className="oc-id">{order.id}</div>
              <div className="oc-date">{order.date}</div>
            </div>
            <div className="oc-buyer">
              <div className="buyer-avatar">{order.buyer[0]}</div>
              <div>
                <div className="buyer-name">{order.buyer}</div>
                <div className="buyer-loc">📍 {order.location}</div>
              </div>
            </div>
            <div className="oc-product">
              <div className="op-name">{order.product}</div>
              <div className="op-qty">Qty: {order.qty} {order.unit}</div>
            </div>
            <div className="oc-total">₹{order.total.toLocaleString()}</div>
            <div className="oc-status">
              <span className={`status-pill ${order.status}`}>{order.status}</span>
            </div>
            <div className="oc-actions">
              {order.status === "processing" && (
                <button className="oa-btn ship" onClick={() => updateStatus(order.id, "shipped")}>Mark Shipped</button>
              )}
              {order.status === "shipped" && (
                <button className="oa-btn deliver" onClick={() => updateStatus(order.id, "delivered")}>Mark Delivered</button>
              )}
              {(order.status === "delivered" || order.status === "cancelled") && (
                <span className="oa-done">{order.status === "delivered" ? "✓ Completed" : "✕ Cancelled"}</span>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="empty-state">No orders found</div>}
      </div>
    </div>
  );
}

function AccountView({ shop }) {
  const [editing, setEditing] = useState(false);
  const [info, setInfo] = useState({ name: shop.name, owner: shop.owner, location: shop.location, phone: "+91 98765 43210", email: "seller@agribazar.in", upi: "seller@upi", gst: "27AABCU9603R1ZX" });

  return (
    <div className="view-account">
      <div className="account-hero">
        <div className="account-avatar">{shop.name[0]}</div>
        <div className="account-info">
          <h2 className="account-shopname">{shop.name}</h2>
          <p className="account-owner">Owned by {shop.owner}</p>
          <div className="account-meta">
            <span>📍 {shop.location}</span>
            <span>📅 Joined {shop.joined}</span>
            <span>⭐ {shop.rating} rating</span>
          </div>
        </div>
        <button className="edit-profile-btn" onClick={() => setEditing(!editing)}>
          {editing ? "Cancel" : "✏️ Edit Profile"}
        </button>
      </div>

      <div className="account-sections">
        <div className="acc-section">
          <h3>Shop Information</h3>
          <div className="acc-fields">
            {[
              { label: "Shop Name", key: "name", icon: "🏪" },
              { label: "Owner Name", key: "owner", icon: "👤" },
              { label: "Location", key: "location", icon: "📍" },
              { label: "Phone", key: "phone", icon: "📞" },
              { label: "Email", key: "email", icon: "📧" },
            ].map(f => (
              <div className="acc-field" key={f.key}>
                <span className="af-icon">{f.icon}</span>
                <div className="af-content">
                  <div className="af-label">{f.label}</div>
                  {editing
                    ? <input className="af-input" value={info[f.key]} onChange={e => setInfo(i => ({ ...i, [f.key]: e.target.value }))} />
                    : <div className="af-value">{info[f.key]}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="acc-section">
          <h3>Payment & Business</h3>
          <div className="acc-fields">
            {[
              { label: "UPI ID", key: "upi", icon: "💳" },
              { label: "GST Number", key: "gst", icon: "🏛️" },
            ].map(f => (
              <div className="acc-field" key={f.key}>
                <span className="af-icon">{f.icon}</span>
                <div className="af-content">
                  <div className="af-label">{f.label}</div>
                  {editing
                    ? <input className="af-input" value={info[f.key]} onChange={e => setInfo(i => ({ ...i, [f.key]: e.target.value }))} />
                    : <div className="af-value">{info[f.key]}</div>}
                </div>
              </div>
            ))}
          </div>

          <div className="acc-stats-row">
            <div className="acc-stat">
              <div className="as-val">₹{(shop.totalSales / 1000).toFixed(1)}K</div>
              <div className="as-lab">Total Revenue</div>
            </div>
            <div className="acc-stat">
              <div className="as-val">{shop.orders}</div>
              <div className="as-lab">Total Orders</div>
            </div>
            <div className="acc-stat">
              <div className="as-val">{shop.rating} ⭐</div>
              <div className="as-lab">Avg. Rating</div>
            </div>
          </div>

          {editing && (
            <button className="save-profile-btn" onClick={() => setEditing(false)}>Save Changes</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrdersView

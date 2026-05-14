import React from 'react'
import "./SellerDashboard.css";
const OverviewView = () => {
  return (
    <div className="view-overview">
      <div className="stats-grid">
        <StatCard icon="📦" label="Total Products" value="8" sub="2 low stock · 1 out" color="#22c55e" />
        <StatCard icon="🛒" label="Total Orders" value={shop.orders} sub="This month" color="#3b82f6" />
        <StatCard icon="💰" label="Total Revenue" value={`₹${(shop.totalSales / 1000).toFixed(1)}K`} sub="Lifetime earnings" color="#f59e0b" />
        <StatCard icon="⭐" label="Shop Rating" value={shop.rating} sub="Out of 5.0" color="#a855f7" />
      </div>

      <div className="overview-bottom">
        <div className="overview-card">
          <div className="oc-header">
            <h3>Recent Orders</h3>
            <span className="oc-badge">{ORDERS_DATA.length} total</span>
          </div>
          <div className="recent-orders">
            {ORDERS_DATA.slice(0, 5).map(order => (
              <div className="ro-row" key={order.id}>
                <div className="ro-id">{order.id}</div>
                <div className="ro-buyer">{order.buyer}</div>
                <div className="ro-product">{order.product}</div>
                <div className="ro-total">₹{order.total.toLocaleString()}</div>
                <span className={`status-pill ${order.status}`}>{order.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="overview-card">
          <div className="oc-header">
            <h3>Stock Alerts</h3>
            <span className="oc-badge alert">3 items</span>
          </div>
          <div className="stock-alerts">
            {PRODUCTS_DATA.filter(p => p.status !== "active").map(p => (
              <div className="sa-row" key={p.id}>
                <span className="sa-icon">{p.image}</span>
                <div className="sa-info">
                  <div className="sa-name">{p.name}</div>
                  <div className="sa-stock">{p.stock === 0 ? "Out of stock" : `Only ${p.stock} ${p.unit} left`}</div>
                </div>
                <span className={`stock-badge ${p.status}`}>
                  {p.status === "out" ? "Out" : "Low"}
                </span>
              </div>
            ))}
          </div>

          <div className="oc-header" style={{ marginTop: "24px" }}>
            <h3>Top Selling</h3>
          </div>
          {PRODUCTS_DATA.sort((a, b) => b.sold - a.sold).slice(0, 3).map((p, i) => (
            <div className="top-row" key={p.id}>
              <span className="top-rank">#{i + 1}</span>
              <span className="top-icon">{p.image}</span>
              <div className="top-info">
                <div className="top-name">{p.name}</div>
                <div className="top-sold">{p.sold} units sold</div>
              </div>
              <div className="top-rev">₹{(p.sold * p.price).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OverviewView;

import React from 'react'
import "./SellerDashboard.css";
import { useState,useEffect} from 'react';
import API from '../services/API';


const OrdersView = ({shopId,ontotalorder}) => {
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);


const statusOptions = [
  "all",
  "placed",
  "packed",
  "delivered"
];

console.log("the shop id is", shopId)
useEffect(() => {
  fetchOrders();
}, [shopId]);

const fetchOrders = async () => {
  try {
    const res = await API.get(`/orders/shop/${shopId}`);
    ontotalorder(res.data.length);
    const formatted = res.data.map(order => ({
      id: order.id,
      buyer: order.customerName,
      date: new Date(order.orderTime).toLocaleDateString(),
      location: order.villageName,
      product: order.items
        .map(item => item.productName)
        .join(", "),
      qty: order.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
      unit: "items",
      total: order.totalAmount,
      status: order.status.toLowerCase()
    }));

    setOrders(formatted);
  } catch (err) {
    console.log(err);
  }
};
console.log("the orders are",orders);

  const filtered = orders.filter(
  o =>
    (filterStatus === "all" ||
      o.status === filterStatus) &&
    (
      o.buyer
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(o.id)
        .includes(search)
    )
);

const updateStatus = async (
  orderId,
  status
) => {
  try {
    await API.put(
      `/orders/${orderId}/status`,
      null,
      {
        params: {
          status: status.toUpperCase()
        }
      }
    );

    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, status }
          : order
      )
    );
  } catch (err) {
    console.log(err);
  }
};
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
              {order.status === "placed" && (
  <button
    className="oa-btn ship"
    onClick={() =>
      updateStatus(
        order.id,
        "packed"
      )
    }
  >
    Mark Packed
  </button>
)}

{order.status === "packed" && (
  <button
    className="oa-btn deliver"
    onClick={() =>
      updateStatus(
        order.id,
        "delivered"
      )
    }
  >
    Mark Delivered
  </button>
)}

{order.status === "delivered" && (
  <span className="oa-done">
    ✓ Completed
  </span>
)}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="empty-state">No orders found</div>}
      </div>
    </div>
  );
}


export default OrdersView

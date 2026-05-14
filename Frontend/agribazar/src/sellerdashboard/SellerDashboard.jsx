import { useEffect, useState } from "react";
import "./SellerDashboard.css";
import { useNavigate} from "react-router-dom";
import API from "../services/API";

const SHOPS = [
  { id: 1, name: "Green Valley Agro Store", owner: "Ramesh Patil", location: "Pune, Maharashtra", joined: "Jan 2023", rating: 4.7, totalSales: 128400, orders: 342 },
  { id: 2, name: "Krishi Bhandar", owner: "Suresh Deshmukh", location: "Nashik, Maharashtra", joined: "Mar 2022", rating: 4.5, totalSales: 95600, orders: 219 },
  { id: 3, name: "Agro Vision", owner: "Priya Sharma", location: "Nagpur, Maharashtra", joined: "Jun 2023", rating: 4.8, totalSales: 203100, orders: 481 },
  { id: 4, name: "Farm Fresh Hub", owner: "Anil Kumar", location: "Aurangabad, Maharashtra", joined: "Nov 2022", rating: 4.3, totalSales: 67200, orders: 154 },
  { id: 5, name: "Kisaan Seva Kendra", owner: "Meena Jadhav", location: "Kolhapur, Maharashtra", joined: "Aug 2021", rating: 4.9, totalSales: 312750, orders: 703 },
  { id: 6, name: "Dharti Agro Mart", owner: "Vijay Bhosale", location: "Solapur, Maharashtra", joined: "Feb 2023", rating: 4.6, totalSales: 88300, orders: 196 },
];
const PRODUCTS_DATA = [
  { id: 1, name: "NPK 19-19-19 Fertilizer", category: "Nutrients", price: 480, stock: 250, unit: "kg", image: "🌿", status: "active", sold: 120 },
  { id: 2, name: "Mancozeb 75% WP Fungicide", category: "Fungicides", price: 340, stock: 85, unit: "kg", image: "🍄", status: "active", sold: 60 },
  { id: 3, name: "Chlorpyrifos 20% EC", category: "Pesticides", price: 520, stock: 12, unit: "litre", image: "🐛", status: "low", sold: 88 },
  { id: 4, name: "Urea (46% N)", category: "Nutrients", price: 260, stock: 0, unit: "kg", image: "💊", status: "out", sold: 200 },
  { id: 5, name: "Drip Irrigation Kit", category: "Equipment", price: 2800, stock: 30, unit: "set", image: "💧", status: "active", sold: 15 },
  { id: 6, name: "Neem Oil Spray", category: "Organic", price: 180, stock: 150, unit: "litre", image: "🌱", status: "active", sold: 75 },
  { id: 7, name: "Potassium Humate", category: "Nutrients", price: 390, stock: 8, unit: "kg", image: "🌾", status: "low", sold: 42 },
  { id: 8, name: "Trichoderma Viride", category: "Bio-pesticides", price: 220, stock: 60, unit: "kg", image: "🦠", status: "active", sold: 38 },
];

const ORDERS_DATA = [
  { id: "ORD-2841", buyer: "Mahesh Kale", product: "NPK 19-19-19 Fertilizer", qty: 10, unit: "kg", total: 4800, date: "12 May 2025", status: "delivered", location: "Pune" },
  { id: "ORD-2840", buyer: "Santosh More", product: "Neem Oil Spray", qty: 5, unit: "litre", total: 900, date: "11 May 2025", status: "shipped", location: "Nashik" },
  { id: "ORD-2839", buyer: "Kavita Nikam", product: "Mancozeb 75% WP", qty: 2, unit: "kg", total: 680, date: "11 May 2025", status: "processing", location: "Nagpur" },
  { id: "ORD-2838", buyer: "Dinesh Yadav", product: "Drip Irrigation Kit", qty: 1, unit: "set", total: 2800, date: "10 May 2025", status: "delivered", location: "Aurangabad" },
  { id: "ORD-2837", buyer: "Anita Pawar", product: "Trichoderma Viride", qty: 3, unit: "kg", total: 660, date: "09 May 2025", status: "cancelled", location: "Kolhapur" },
  { id: "ORD-2836", buyer: "Ravi Gaikwad", product: "Chlorpyrifos 20% EC", qty: 4, unit: "litre", total: 2080, date: "08 May 2025", status: "delivered", location: "Solapur" },
  { id: "ORD-2835", buyer: "Sunita Mane", product: "Urea (46% N)", qty: 20, unit: "kg", total: 5200, date: "07 May 2025", status: "shipped", location: "Pune" },
  { id: "ORD-2834", buyer: "Prakash Shinde", product: "Potassium Humate", qty: 5, unit: "kg", total: 1950, date: "06 May 2025", status: "processing", location: "Nashik" },
];

const CATEGORIES = ["All", "Nutrients", "Fungicides", "Pesticides", "Equipment", "Organic", "Bio-pesticides"];




function StatCard({ icon, label, value, sub, color }) {
  return (
    <div className="stat-card" style={{ "--accent": color }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-body">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
        {sub && <div className="stat-sub">{sub}</div>}
      </div>
      <div className="stat-bar" />
    </div>
  );
}


export default function SellerDashboard() {
  const [activeShop, setActiveShop] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const[user,setUser]=useState("");
  const shop = SHOPS.find(s => s.id === activeShop);


   useEffect(() => {
    API.get("/auth/me")
      .then(res => setUser(res.data))
      .catch(err => console.log(err));

}, []);


  const tabs = [
    { id: "overview", label: "Overview", icon: "⊞" },
    { id: "products", label: "My Products", icon: "📦" },
    { id: "orders", label: "Orders", icon: "🛒" },
    { id: "account", label: "Account", icon: "👤" },
  ];

  return (
    <div className="sd-root">
      <aside className="sd-sidebar">
        <div className="sidebar-brand">
          <span className="brand-leaf">🌾</span>
          <span className="brand-name">AgriBazar</span>
          <span className="brand-tag">Seller</span>
        </div>

        {/* <ShopSelector selected={activeShop} onSelect={id => { setActiveShop(id); setActiveTab("overview"); }} /> */}

        <nav className="sidebar-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-label">{tab.label}</span>
              {tab.id === "orders" && <span className="nav-badge">8</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sf-seller">
            <div className="sf-avatar">{user.name}</div>
            <div>
              <div className="sf-name">{user.name}</div>
              <div className="sf-role">Seller Account</div>
            </div>
          </div>
          <button className="sf-logout"
          onClick={()=> {
            localStorage.removeItem("token");
            navigate("/login");
          }}>
            ⎋ Logout</button>
        </div>
      </aside>

      {/* Main content */}
      <main className="sd-main">
        {/* Top header */}
        <header className="sd-header">
          <div className="header-left">
            <h1 className="shop-title">{shop.name}</h1>
            <div className="shop-meta-row">
              <span className="shop-loc">📍 {shop.location}</span>
              <span className="shop-rating">⭐ {shop.rating}</span>
              <span className={`shop-status active`}>● Active</span>
            </div>
          </div>
          <div className="header-right">
            <div className="header-stat">
              <span className="hs-val">₹{(shop.totalSales / 1000).toFixed(1)}K</span>
              <span className="hs-lab">Revenue</span>
            </div>
            <div className="header-stat">
              <span className="hs-val">{shop.orders}</span>
              <span className="hs-lab">Orders</span>
            </div>
            <div className="notif-btn">🔔<span className="notif-dot" /></div>
          </div>
        </header>

        {/* Tab bar */}
        <div className="tab-bar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* <div className="sd-content">
          {activeTab === "overview" && <OverviewView shop={shop} />}
          {activeTab === "products" && <ProductsView />}
          {activeTab === "orders" && <OrdersView />}
          {activeTab === "account" && <AccountView shop={shop} />}
        </div> */}
      </main>
    </div>
  );
}










// ── VIEWS ──────────────────────────────────────────────────────────────────

// function OverviewView({ shop }) {
//   return (
//     <div className="view-overview">
//       <div className="stats-grid">
//         <StatCard icon="📦" label="Total Products" value="8" sub="2 low stock · 1 out" color="#22c55e" />
//         <StatCard icon="🛒" label="Total Orders" value={shop.orders} sub="This month" color="#3b82f6" />
//         <StatCard icon="💰" label="Total Revenue" value={`₹${(shop.totalSales / 1000).toFixed(1)}K`} sub="Lifetime earnings" color="#f59e0b" />
//         <StatCard icon="⭐" label="Shop Rating" value={shop.rating} sub="Out of 5.0" color="#a855f7" />
//       </div>

//       <div className="overview-bottom">
//         {/* Recent Orders */}
//         <div className="overview-card">
//           <div className="oc-header">
//             <h3>Recent Orders</h3>
//             <span className="oc-badge">{ORDERS_DATA.length} total</span>
//           </div>
//           <div className="recent-orders">
//             {ORDERS_DATA.slice(0, 5).map(order => (
//               <div className="ro-row" key={order.id}>
//                 <div className="ro-id">{order.id}</div>
//                 <div className="ro-buyer">{order.buyer}</div>
//                 <div className="ro-product">{order.product}</div>
//                 <div className="ro-total">₹{order.total.toLocaleString()}</div>
//                 <span className={`status-pill ${order.status}`}>{order.status}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Low Stock Alert */}
//         <div className="overview-card">
//           <div className="oc-header">
//             <h3>Stock Alerts</h3>
//             <span className="oc-badge alert">3 items</span>
//           </div>
//           <div className="stock-alerts">
//             {PRODUCTS_DATA.filter(p => p.status !== "active").map(p => (
//               <div className="sa-row" key={p.id}>
//                 <span className="sa-icon">{p.image}</span>
//                 <div className="sa-info">
//                   <div className="sa-name">{p.name}</div>
//                   <div className="sa-stock">{p.stock === 0 ? "Out of stock" : `Only ${p.stock} ${p.unit} left`}</div>
//                 </div>
//                 <span className={`stock-badge ${p.status}`}>
//                   {p.status === "out" ? "Out" : "Low"}
//                 </span>
//               </div>
//             ))}
//           </div>

//           <div className="oc-header" style={{ marginTop: "24px" }}>
//             <h3>Top Selling</h3>
//           </div>
//           {PRODUCTS_DATA.sort((a, b) => b.sold - a.sold).slice(0, 3).map((p, i) => (
//             <div className="top-row" key={p.id}>
//               <span className="top-rank">#{i + 1}</span>
//               <span className="top-icon">{p.image}</span>
//               <div className="top-info">
//                 <div className="top-name">{p.name}</div>
//                 <div className="top-sold">{p.sold} units sold</div>
//               </div>
//               <div className="top-rev">₹{(p.sold * p.price).toLocaleString()}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// function ProductsView() {
//   const [products, setProducts] = useState(PRODUCTS_DATA);
//   const [category, setCategory] = useState("All");
//   const [search, setSearch] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [editData, setEditData] = useState({});
//   const [showAdd, setShowAdd] = useState(false);
//   const [newProduct, setNewProduct] = useState({ name: "", category: "Nutrients", price: "", stock: "", unit: "kg" });

//   const filtered = products.filter(p =>
//     (category === "All" || p.category === category) &&
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const startEdit = (p) => { setEditId(p.id); setEditData({ price: p.price, stock: p.stock }); };
//   const saveEdit = (id) => {
//     setProducts(prev => prev.map(p => p.id === id
//       ? { ...p, price: Number(editData.price), stock: Number(editData.stock), status: Number(editData.stock) === 0 ? "out" : Number(editData.stock) < 15 ? "low" : "active" }
//       : p));
//     setEditId(null);
//   };
//   const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));
//   const addProduct = () => {
//     if (!newProduct.name || !newProduct.price || !newProduct.stock) return;
//     const p = { ...newProduct, id: Date.now(), image: "📦", status: Number(newProduct.stock) === 0 ? "out" : "active", sold: 0, price: Number(newProduct.price), stock: Number(newProduct.stock) };
//     setProducts(prev => [p, ...prev]);
//     setNewProduct({ name: "", category: "Nutrients", price: "", stock: "", unit: "kg" });
//     setShowAdd(false);
//   };

//   return (
//     <div className="view-products">
//       <div className="products-toolbar">
//         <div className="search-box">
//           <span>🔍</span>
//           <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
//         </div>
//         <div className="cat-filters">
//           {CATEGORIES.map(c => (
//             <button key={c} className={`cat-btn ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
//           ))}
//         </div>
//         <button className="add-btn" onClick={() => setShowAdd(true)}>＋ Add Product</button>
//       </div>

//       {showAdd && (
//         <div className="add-product-form">
//           <h3>Add New Product</h3>
//           <div className="apf-grid">
//             <div className="apf-field">
//               <label>Product Name</label>
//               <input value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} placeholder="e.g. DAP Fertilizer" />
//             </div>
//             <div className="apf-field">
//               <label>Category</label>
//               <select value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}>
//                 {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
//               </select>
//             </div>
//             <div className="apf-field">
//               <label>Price (₹)</label>
//               <input type="number" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} placeholder="0" />
//             </div>
//             <div className="apf-field">
//               <label>Stock Quantity</label>
//               <input type="number" value={newProduct.stock} onChange={e => setNewProduct(p => ({ ...p, stock: e.target.value }))} placeholder="0" />
//             </div>
//             <div className="apf-field">
//               <label>Unit</label>
//               <select value={newProduct.unit} onChange={e => setNewProduct(p => ({ ...p, unit: e.target.value }))}>
//                 {["kg", "litre", "set", "packet", "bottle"].map(u => <option key={u}>{u}</option>)}
//               </select>
//             </div>
//           </div>
//           <div className="apf-actions">
//             <button className="btn-save" onClick={addProduct}>Add Product</button>
//             <button className="btn-cancel" onClick={() => setShowAdd(false)}>Cancel</button>
//           </div>
//         </div>
//       )}

//       <div className="products-table-wrap">
//         <table className="products-table">
//           <thead>
//             <tr>
//               <th>Product</th>
//               <th>Category</th>
//               <th>Price (₹)</th>
//               <th>Stock</th>
//               <th>Sold</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.map(p => (
//               <tr key={p.id}>
//                 <td>
//                   <div className="prod-name-cell">
//                     <span className="prod-emoji">{p.image}</span>
//                     <span>{p.name}</span>
//                   </div>
//                 </td>
//                 <td><span className="cat-tag">{p.category}</span></td>
//                 <td>
//                   {editId === p.id
//                     ? <input className="inline-edit" type="number" value={editData.price} onChange={e => setEditData(d => ({ ...d, price: e.target.value }))} />
//                     : `₹${p.price}`}
//                 </td>
//                 <td>
//                   {editId === p.id
//                     ? <input className="inline-edit" type="number" value={editData.stock} onChange={e => setEditData(d => ({ ...d, stock: e.target.value }))} />
//                     : `${p.stock} ${p.unit}`}
//                 </td>
//                 <td>{p.sold} {p.unit}</td>
//                 <td><span className={`status-pill ${p.status}`}>{p.status === "out" ? "Out of Stock" : p.status === "low" ? "Low Stock" : "Active"}</span></td>
//                 <td>
//                   <div className="action-btns">
//                     {editId === p.id
//                       ? <>
//                           <button className="ab-save" onClick={() => saveEdit(p.id)}>Save</button>
//                           <button className="ab-cancel" onClick={() => setEditId(null)}>✕</button>
//                         </>
//                       : <>
//                           <button className="ab-edit" onClick={() => startEdit(p)}>✏️ Edit</button>
//                           <button className="ab-del" onClick={() => deleteProduct(p.id)}>🗑️</button>
//                         </>}
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//         {filtered.length === 0 && <div className="empty-state">No products found</div>}
//       </div>
//     </div>
//   );
// }




// function OrdersView() {
//   const [orders, setOrders] = useState(ORDERS_DATA);
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [search, setSearch] = useState("");

//   const statusOptions = ["all", "processing", "shipped", "delivered", "cancelled"];

//   const filtered = orders.filter(o =>
//     (filterStatus === "all" || o.status === filterStatus) &&
//     (o.buyer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase()))
//   );

//   const updateStatus = (id, status) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));

//   const counts = statusOptions.reduce((acc, s) => {
//     acc[s] = s === "all" ? orders.length : orders.filter(o => o.status === s).length;
//     return acc;
//   }, {});

//   return (
//     <div className="view-orders">
//       <div className="orders-toolbar">
//         <div className="search-box">
//           <span>🔍</span>
//           <input placeholder="Search by buyer or order ID..." value={search} onChange={e => setSearch(e.target.value)} />
//         </div>
//         <div className="status-filters">
//           {statusOptions.map(s => (
//             <button key={s} className={`status-filter-btn ${filterStatus === s ? "active" : ""} ${s}`} onClick={() => setFilterStatus(s)}>
//               {s.charAt(0).toUpperCase() + s.slice(1)} <span className="sf-count">{counts[s]}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="orders-list">
//         {filtered.map(order => (
//           <div className="order-card" key={order.id}>
//             <div className="oc-left">
//               <div className="oc-id">{order.id}</div>
//               <div className="oc-date">{order.date}</div>
//             </div>
//             <div className="oc-buyer">
//               <div className="buyer-avatar">{order.buyer[0]}</div>
//               <div>
//                 <div className="buyer-name">{order.buyer}</div>
//                 <div className="buyer-loc">📍 {order.location}</div>
//               </div>
//             </div>
//             <div className="oc-product">
//               <div className="op-name">{order.product}</div>
//               <div className="op-qty">Qty: {order.qty} {order.unit}</div>
//             </div>
//             <div className="oc-total">₹{order.total.toLocaleString()}</div>
//             <div className="oc-status">
//               <span className={`status-pill ${order.status}`}>{order.status}</span>
//             </div>
//             <div className="oc-actions">
//               {order.status === "processing" && (
//                 <button className="oa-btn ship" onClick={() => updateStatus(order.id, "shipped")}>Mark Shipped</button>
//               )}
//               {order.status === "shipped" && (
//                 <button className="oa-btn deliver" onClick={() => updateStatus(order.id, "delivered")}>Mark Delivered</button>
//               )}
//               {(order.status === "delivered" || order.status === "cancelled") && (
//                 <span className="oa-done">{order.status === "delivered" ? "✓ Completed" : "✕ Cancelled"}</span>
//               )}
//             </div>
//           </div>
//         ))}
//         {filtered.length === 0 && <div className="empty-state">No orders found</div>}
//       </div>
//     </div>
//   );
// }

// function AccountView({ shop }) {
//   const [editing, setEditing] = useState(false);
//   const [info, setInfo] = useState({ name: shop.name, owner: shop.owner, location: shop.location, phone: "+91 98765 43210", email: "seller@agribazar.in", upi: "seller@upi", gst: "27AABCU9603R1ZX" });

//   return (
//     <div className="view-account">
//       <div className="account-hero">
//         <div className="account-avatar">{shop.name[0]}</div>
//         <div className="account-info">
//           <h2 className="account-shopname">{shop.name}</h2>
//           <p className="account-owner">Owned by {shop.owner}</p>
//           <div className="account-meta">
//             <span>📍 {shop.location}</span>
//             <span>📅 Joined {shop.joined}</span>
//             <span>⭐ {shop.rating} rating</span>
//           </div>
//         </div>
//         <button className="edit-profile-btn" onClick={() => setEditing(!editing)}>
//           {editing ? "Cancel" : "✏️ Edit Profile"}
//         </button>
//       </div>

//       <div className="account-sections">
//         <div className="acc-section">
//           <h3>Shop Information</h3>
//           <div className="acc-fields">
//             {[
//               { label: "Shop Name", key: "name", icon: "🏪" },
//               { label: "Owner Name", key: "owner", icon: "👤" },
//               { label: "Location", key: "location", icon: "📍" },
//               { label: "Phone", key: "phone", icon: "📞" },
//               { label: "Email", key: "email", icon: "📧" },
//             ].map(f => (
//               <div className="acc-field" key={f.key}>
//                 <span className="af-icon">{f.icon}</span>
//                 <div className="af-content">
//                   <div className="af-label">{f.label}</div>
//                   {editing
//                     ? <input className="af-input" value={info[f.key]} onChange={e => setInfo(i => ({ ...i, [f.key]: e.target.value }))} />
//                     : <div className="af-value">{info[f.key]}</div>}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="acc-section">
//           <h3>Payment & Business</h3>
//           <div className="acc-fields">
//             {[
//               { label: "UPI ID", key: "upi", icon: "💳" },
//               { label: "GST Number", key: "gst", icon: "🏛️" },
//             ].map(f => (
//               <div className="acc-field" key={f.key}>
//                 <span className="af-icon">{f.icon}</span>
//                 <div className="af-content">
//                   <div className="af-label">{f.label}</div>
//                   {editing
//                     ? <input className="af-input" value={info[f.key]} onChange={e => setInfo(i => ({ ...i, [f.key]: e.target.value }))} />
//                     : <div className="af-value">{info[f.key]}</div>}
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="acc-stats-row">
//             <div className="acc-stat">
//               <div className="as-val">₹{(shop.totalSales / 1000).toFixed(1)}K</div>
//               <div className="as-lab">Total Revenue</div>
//             </div>
//             <div className="acc-stat">
//               <div className="as-val">{shop.orders}</div>
//               <div className="as-lab">Total Orders</div>
//             </div>
//             <div className="acc-stat">
//               <div className="as-val">{shop.rating} ⭐</div>
//               <div className="as-lab">Avg. Rating</div>
//             </div>
//           </div>

//           {editing && (
//             <button className="save-profile-btn" onClick={() => setEditing(false)}>Save Changes</button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// ── Main Dashboard ─────────────────────────────────────────────────────────


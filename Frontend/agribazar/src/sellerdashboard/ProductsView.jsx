import React from 'react'
import "./SellerDashboard.css";
import { useState } from 'react';
const ProductsView = () => {
    const [products, setProducts] = useState(PRODUCTS_DATA);
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({});
    const [showAdd, setShowAdd] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: "", category: "Nutrients", price: "", stock: "", unit: "kg" });
  
    const filtered = products.filter(p =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  
    const startEdit = (p) => { setEditId(p.id); setEditData({ price: p.price, stock: p.stock }); };
    const saveEdit = (id) => {
      setProducts(prev => prev.map(p => p.id === id
        ? { ...p, price: Number(editData.price), stock: Number(editData.stock), status: Number(editData.stock) === 0 ? "out" : Number(editData.stock) < 15 ? "low" : "active" }
        : p));
      setEditId(null);
    };
    const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));
    const addProduct = () => {
      if (!newProduct.name || !newProduct.price || !newProduct.stock) return;
      const p = { ...newProduct, id: Date.now(), image: "📦", status: Number(newProduct.stock) === 0 ? "out" : "active", sold: 0, price: Number(newProduct.price), stock: Number(newProduct.stock) };
      setProducts(prev => [p, ...prev]);
      setNewProduct({ name: "", category: "Nutrients", price: "", stock: "", unit: "kg" });
      setShowAdd(false);
    };
  
    return (
      <div className="view-products">
        <div className="products-toolbar">
          <div className="search-box">
            <span>🔍</span>
            <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="cat-filters">
            {CATEGORIES.map(c => (
              <button key={c} className={`cat-btn ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <button className="add-btn" onClick={() => setShowAdd(true)}>＋ Add Product</button>
        </div>
  
        {showAdd && (
          <div className="add-product-form">
            <h3>Add New Product</h3>
            <div className="apf-grid">
              <div className="apf-field">
                <label>Product Name</label>
                <input value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} placeholder="e.g. DAP Fertilizer" />
              </div>
              <div className="apf-field">
                <label>Category</label>
                <select value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}>
                  {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="apf-field">
                <label>Price (₹)</label>
                <input type="number" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} placeholder="0" />
              </div>
              <div className="apf-field">
                <label>Stock Quantity</label>
                <input type="number" value={newProduct.stock} onChange={e => setNewProduct(p => ({ ...p, stock: e.target.value }))} placeholder="0" />
              </div>
              <div className="apf-field">
                <label>Unit</label>
                <select value={newProduct.unit} onChange={e => setNewProduct(p => ({ ...p, unit: e.target.value }))}>
                  {["kg", "litre", "set", "packet", "bottle"].map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
            </div>
            <div className="apf-actions">
              <button className="btn-save" onClick={addProduct}>Add Product</button>
              <button className="btn-cancel" onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        )}
  
        <div className="products-table-wrap">
          <table className="products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price (₹)</th>
                <th>Stock</th>
                <th>Sold</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="prod-name-cell">
                      <span className="prod-emoji">{p.image}</span>
                      <span>{p.name}</span>
                    </div>
                  </td>
                  <td><span className="cat-tag">{p.category}</span></td>
                  <td>
                    {editId === p.id
                      ? <input className="inline-edit" type="number" value={editData.price} onChange={e => setEditData(d => ({ ...d, price: e.target.value }))} />
                      : `₹${p.price}`}
                  </td>
                  <td>
                    {editId === p.id
                      ? <input className="inline-edit" type="number" value={editData.stock} onChange={e => setEditData(d => ({ ...d, stock: e.target.value }))} />
                      : `${p.stock} ${p.unit}`}
                  </td>
                  <td>{p.sold} {p.unit}</td>
                  <td><span className={`status-pill ${p.status}`}>{p.status === "out" ? "Out of Stock" : p.status === "low" ? "Low Stock" : "Active"}</span></td>
                  <td>
                    <div className="action-btns">
                      {editId === p.id
                        ? <>
                            <button className="ab-save" onClick={() => saveEdit(p.id)}>Save</button>
                            <button className="ab-cancel" onClick={() => setEditId(null)}>✕</button>
                          </>
                        : <>
                            <button className="ab-edit" onClick={() => startEdit(p)}>✏️ Edit</button>
                            <button className="ab-del" onClick={() => deleteProduct(p.id)}>🗑️</button>
                          </>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="empty-state">No products found</div>}
        </div>
      </div>
    );
  }

export default ProductsView

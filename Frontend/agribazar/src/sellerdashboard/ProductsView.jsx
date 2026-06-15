import React, { useEffect } from 'react'
import "./SellerDashboard.css";
import { useState } from 'react';
import API from '../services/API';
const ProductsView = ({shopId}) => {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({});
    const [showAdd, setShowAdd] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: "", category: "Nutrients", price: "", stock: "", unit: "kg" });
  
const CATEGORIES=["All","fungicides","herbicides","nutrients","insecticides","fertilizers","seeds"]
    const filtered = products.filter((p) => {
  const matchesCategory =
    category === "All" ||
    p.product?.category?.toLowerCase() === category.toLowerCase();

  const matchesSearch =
    p.product?.name?.toLowerCase().includes(search.toLowerCase());

  return matchesCategory && matchesSearch;
});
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
  
useEffect(()=>{
  fetchproducts();
},[shopId]);

useEffect(() => {
}, [products]);

const fetchproducts=async()=>{
    try{
      const response = await API.get(`/api/shops/${shopId}/products`)
      if(response.status===200){
setProducts(response.data);

      }
    }
    catch(err){
console.log("the fetching prodducts errro from shops are", err);
    }
  }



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
                      <span className="prod-emoji"> 
                      <img
          src={`https://agribazar-uploads.s3.ap-south-1.amazonaws.com/${p.product?.imageUrl}`}
          className='shop-avatar'
        /></span>
                      <span>{p.product?.name}</span>
                    </div>
                  </td>
                  <td><span className="cat-tag">{p.product?.category}</span></td>
                  <td>
                    {editId === p.id
                      ? <input className="inline-edit" type="number" value={editData.price} onChange={e => setEditData(d => ({ ...d, price: e.target.value }))} />
                      : `${p.price}`}
                  </td>
                  <td>
                    {editId === p.id
                      ? <input className="inline-edit" type="number" value={editData.stock} onChange={e => setEditData(d => ({ ...d, stock: e.target.value }))} />
                      : `${p.quantity}`}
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

import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Productdetails.css";
import { FaShoppingCart } from "react-icons/fa";
import { FaStore } from "react-icons/fa";
import ChatBox from "./ChatBox";
import AIChatBox from "./AIChatBox";
import API from "../services/API";

const Productdetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [chatMode, setChatMode] = useState("farmers"); 

  const productData = location.state?.product;
  if (!productData) {
    return <h2>No product data found</h2>;
  }
  useEffect(() => {
    API.get("/chat/me")
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, []);
  const product = productData.product;

  return (
    <div className="product-details-container">
      <div className="product-upper-portion">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="shopname">
        <h1>
          Product of {productData.shopname} <FaStore />
        </h1>
      </div>
      </div>
      <div className="products-section">
        <div className="product-details-card">
          <img
            src={`https://agribazar-uploads.s3.ap-south-1.amazonaws.com/${product?.imageUrl}`}
            alt={product?.name}
            className="product-details-image"
          />
          <div className="product-info">
            <h1>{product?.name}</h1>
            <p className="price">
              {product.price.replace(/\d+(\.\d+)?/, (match) =>
                parseInt(match)
              )}
            </p>
            <p className="category">
              <strong>Category:</strong> {product?.category}
            </p>
            <p className="crop">
              <strong>Crop:</strong> {product?.cropname}
            </p>
            <p className="description">
              {product?.description || "No description available"}
            </p>
            <div className="btn-section">
              <button className="add-cart-btn">
                Add to Cart <FaShoppingCart />
              </button>
              <button className="buy-now-btn">Buy Now</button>
            </div>
          </div>
        </div>

        <div className="chat-panel">
          <div className="chat-toggle-bar">
            <button
              className={`toggle-btn ${chatMode === "farmers" ? "active" : ""}`}
              onClick={() => setChatMode("farmers")}
            >
              <span className="toggle-icon">🌾</span>
              Farmer Chat
            </button>
            <button
              className={`toggle-btn ai-btn ${chatMode === "ai" ? "active" : ""}`}
              onClick={() => setChatMode("ai")}
            >
              <span className="toggle-icon">🤖</span>
              Ask AI
            </button>
          </div>

          {chatMode === "farmers" ? (
            <ChatBox productId={productData.productId} user={user} />
          ) : (
            <AIChatBox product={product} shopProductId={productData.id}/>
          )}
        </div>
      </div>
    </div>
  );
};

export default Productdetails;

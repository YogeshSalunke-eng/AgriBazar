import React, { useState, useEffect } from "react";
import "./Element.css";
import { FaTruck, FaShoppingCart} from "react-icons/fa";
import API from "../services/API";

const WishList = () => {
  
  return (
    <div className="cart-page">
      <h2 className="cart-title">
         My Orders <FaTruck/>
      </h2>

        <div className="empty-cart">
          <h3>You have no any orders </h3>
          <p>Buy  products<FaShoppingCart/> to track your orders</p>
        </div>
      
    </div>
  );
};

export default WishList;
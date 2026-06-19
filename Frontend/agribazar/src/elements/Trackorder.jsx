import React, { useState, useEffect } from "react";
import "./Element.css";
import {
  FaTruck,
  FaShoppingCart,
  FaBox
} from "react-icons/fa";
import API from "../services/API";

const Trackorder = () => {
  const [orderItems, setOrderItems] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders/my-orders");

        const formattedItems = [];

        res.data.forEach((order) => {
          order.items.forEach((item, index) => {
            formattedItems.push({
              id: `${order.orderTime}-${index}`,
              name: item.productName,
              image: `https://agribazar-uploads.s3.ap-south-1.amazonaws.com/${item.imageUrl}`,
              quantity: item.quantity,
              price: item.price,
              shopName: order.shopName,
              status: order.status,
              orderTime: order.orderTime,
            });
          });
        });

        setOrderItems(formattedItems);
      } catch (err) {
        console.error(err);
        setOrderItems([]);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="cart-page">
      <h2 className="cart-title">
        My Orders <FaTruck />
      </h2>

      {orderItems.length === 0 ? (
        <div className="empty-cart">
          <h3>You have no orders 🛒</h3>
          <p>Order products to track them</p>
        </div>
      ) : (
        <div className="cart-container">
          {orderItems.map((item) => (
            <div className="cart-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <div className="shopandname">
                  <h3>{item.name}</h3>
                  <p>from {item.shopName}</p>
                </div>

                <p>
                  <strong>Quantity:</strong> {item.quantity}
                </p>

                <p className="price">{item.price}</p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        item.status === "DELIVERED"
                          ? "green"
                          : item.status === "PACKED"
                          ? "orange"
                          : "blue",
                    }}
                  >
                    {item.status}
                  </span>
                </p>

                <p>
                  <strong>Ordered On:</strong>{" "}
                  {new Date(item.orderTime).toLocaleString()}
                </p>

                <div className="tracking-info">
                  <FaBox /> {item.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trackorder;
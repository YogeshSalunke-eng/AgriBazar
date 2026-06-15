import React, { useState } from "react";
import API from "../services/API";

const AIChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userText }
    ]);

    setInput("");

    try {
      const res = await API.get("/aichat", {
        params: {
          message: userText,
        },
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: res.data,
        },
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
  <div className="chat-box">

    <div className="chat-messages">

      {messages.length === 0 ? (
        <p>No messages yet</p>
      ) : (
        messages.map((msg, index) => (
          <div
            key={index}
            className="chat-msg"
          >
            <div className="upper-portion">

              <p className="chat-username">
                {msg.sender === "user"
                  ? "You"
                  : "Agri AI"}
              </p>

            </div>

            <p className="chat-content">
              {msg.text}
            </p>

          </div>
        ))
      )}

    </div>

    <div className="chat-input-box">

      <input
        className="chat-input"
        placeholder="Ask AI about this product..."
        value={input}
        onChange={(e) =>
          setInput(e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button
        onClick={sendMessage}
      >
        Send
      </button>

    </div>

  </div>
);
};

export default AIChatBox;
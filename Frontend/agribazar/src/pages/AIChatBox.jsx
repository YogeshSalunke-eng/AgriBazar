import React, { useEffect, useRef, useState } from "react";
import API from "../services/API";
import styles from "./AIChatBox.module.css";

const AIChatBox = ({product,shopProductId}) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
 const messagesEndRef=useRef(null);
 useEffect(()=>{
  messagesEndRef.current?.scrollIntoView({
    behavior:"smooth",
  });
 },[messages]);
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userText }
    ]);

    setInput("");

    try {
      const res = await API.post("/aichat", {
          messsage: userText,
          shopProductId:shopProductId,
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
  <div className={styles.chatBox}>

    <div className={styles.chatMessages}>

      {messages.length === 0 ? (
        <p>No messages yet</p>
      ) : (
        messages.map((msg, index) => (
          <div
            key={index}
className={`${styles.chatMsg} ${
    msg.sender === "user"
      ? styles.userMessage
      : styles.otherMessage
  }`}          >
            <div className={styles.upperPortion}>

              <p className={styles.chatUsername}>
                {msg.sender === "user"
                  ? "You"
                  : "Agri AI"}
              </p>

            </div>

            <p className={styles.chatContent}>
              {msg.text}
            </p>

          </div>
        ))
      )}
    <div ref={messagesEndRef}></div>
    </div>

    <div className={styles.chatInputBox}>

      <input
        className={styles.chatInput}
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

      <button className={styles.sendBtn}
        onClick={sendMessage}
      >
        Send
      </button>

    </div>

  </div>
);
};

export default AIChatBox;
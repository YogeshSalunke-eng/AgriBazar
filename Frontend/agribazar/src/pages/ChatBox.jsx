import { useEffect, useRef, useState } from "react";
import SockJS from "sockjs-client/dist/sockjs";
import Stomp from "stompjs";
import "./Pages.css";
import API from "../services/API";

const ChatBox = ({ productId, user }) => {
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");

  const chatEndRef = useRef(null);

  const stompClient = useRef(null);

  useEffect(() => {

    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages]);

  const loadMessages = async () => {

    if (!productId) return;

    try {

      const res = await API.get(
        `/chat/${productId}`
      );

      setMessages(res.data || []);

    } catch (err) {

      console.error(
        "Error fetching messages:",
        err
      );
    }
  };

  useEffect(() => {

    loadMessages();

  }, [productId]);
 
  useEffect(() => {
    if (!productId) return;
    const socket = new SockJS(
      import.meta.env.VITE_WS_URL
    );

    const client = Stomp.over(socket);

    client.debug = () => {};

    client.connect({}, () => {

      console.log("WebSocket Connected");
      setConnected(true);
      client.subscribe(
        `/topic/product-chat/${productId}`,
        (message) => {

          const newMessage = JSON.parse(
            message.body
          );

          setMessages((prev) => {

            const exists = prev.some(
              (msg) => msg.id === newMessage.id
            );

            if (exists) return prev;

            return [...prev, newMessage];
          });
        }
      );
    });

    stompClient.current = client;

    return () => {

      if (stompClient.current) {

        stompClient.current.disconnect(() => {

          console.log(
            "WebSocket Disconnected"
          );
          setConnected(false);
        });
      }
    };

  }, [productId]);

  const sendMessage = () => {

    if (!content.trim()) return;

    if (
      !stompClient.current ||
      !stompClient.current.connected
    ) {

      console.error(
        "WebSocket not connected"
      );

      return;
    }
     if (!connected) {
   console.log("Still connecting...");
   return;
}
    stompClient.current.send(
      "/app/sendMessage",
      {},
      JSON.stringify({

        senderEmail: user.email,

        shopProductsId: productId,

        content: content,
      })
    );

    setContent("");
  };


  return (

    <div className="chat-box">


      <div className="chat-messages">

        {messages.length === 0 ? (

          <p>No messages yet</p>

        ) : (

          messages.map((msg) => (

            <div
              key={msg.id}
className={`chat-msg ${
    msg.senderName === user.name
      ? "user-message"
      : "other-message"
  }`}            >

              <div className="upper-portion">

                <p className="chat-username">
                  {msg.senderName}
                </p>

                <p className="chat-time">

                  {new Date(
                    msg.timestamp
                  ).toLocaleTimeString()}

                </p>

              </div>

              <p className="chat-content">
                {msg.content}
              </p>

            </div>
          ))
        )}

        <div ref={chatEndRef}></div>

      </div>

      <div className="chat-input-box">

        <input
          className="chat-input"
          placeholder="Ask farmers about this product..."
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          onKeyDown={(e) => {

            if (e.key === "Enter") {

              sendMessage();
            }
          }}
        />

        <button
           disabled={!connected}
        onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  )
};

export default ChatBox;
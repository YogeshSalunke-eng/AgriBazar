import { useState,useEffect, useRef } from "react";

function ChatBoat() {

  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const eventSourceRef=useRef(null);
  const sendMessage=()=>{

setResponse("");

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const eventSource = new EventSource(`http://localhost:8080/chat?message=${encodeURIComponent(message)}`
);
   eventSourceRef.current = eventSource;

    eventSource.onmessage=(event)=>{
      setResponse((prev)=>prev+event.data);
    };
    eventSource.onerror=(error)=>{
      console.log("strreaming error",error);
      eventSource.close();
    };
    
  }
  return (
    <div style={{ padding: "20px" }}>

      <h1>AI Chatbot</h1>

      <input
        type="text"
        placeholder="Ask something..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "300px",
          padding: "10px"
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          marginLeft: "10px",
          padding: "10px"
        }}
      >
        Send
      </button>

      <h3>Response:</h3>

      <p>{response}</p>

    </div>
  );
}

export default ChatBoat;
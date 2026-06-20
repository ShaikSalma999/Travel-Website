import React, { useState } from 'react'
import "./MiniChatApp.css"

export default function MiniChatApp() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (message.trim() === "") return;

    setMessages([...messages, message]);
    setMessage("");
  };
  return (
    <div className="app">
      <div className="chat-container">
        <h2>Mini Chat Application</h2>
   <div className="input-section">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        <button onClick={sendMessage}>
            Send Message
        </button>
        </div>
    <div className="messages-section">
        <h3>Messages</h3>
        {messages.length === 0 ? (
        <p>No messages yet.</p>
        ) : (
        messages.map((msg, index) => (
     <div key={index} className="message">
         {msg}
    </div>
    ))
    )}
    </div>
    </div>
    </div>
  );
}

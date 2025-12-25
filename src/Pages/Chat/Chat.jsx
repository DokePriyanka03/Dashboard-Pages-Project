import { useState } from "react";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import "./Chat.scss";

const Chat = () => {
  const [message, setMessage] = useState("");

  const chats = [
    { id: 1, sender: "patient", text: "Hello Doctor 👋" },
    { id: 2, sender: "doctor", text: "Hi, how can I help you?" },
    { id: 3, sender: "patient", text: "I have stomach pain since morning." },
  ];

  return (
    <div className="chat-page">
      <Breadcrumb
        paths={[
          { label: "Main", to: "/" },
          { label: "Chat" },
        ]}
      />

      <div className="chat-container">
        <div className="chat-header">
          <h3>Andrea Lalema</h3>
          <span>Online</span>
        </div>

        <div className="chat-body">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-message ${chat.sender}`}
            >
              {chat.text}
            </div>
          ))}
        </div>

        <div className="chat-footer">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button>Send</button>
        </div>
      </div>
    </div>
  );
};

export default Chat;

import React, { useState } from "react";
import ChatMessage from "./ChatMessage";

function ChatWindow() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text:
        "Hi! I'm PayPilot AI. Tell me what you want to buy or ask about a payment.",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    const text = input.trim();

    if (!text) return;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text,
      },
      {
        role: "assistant",
        text:
          "I understand. I'll help you compare products, check payment risk and choose the safest payment path.",
      },
    ]);

    setInput("");
  };

  return (
    <div className="chat-window">
      <style>{`
        .chat-window {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 15px;
          overflow: hidden;
        }

        .chat-header {
          padding: 16px;
          border-bottom: 1px solid #edf0f5;
        }

        .chat-header strong {
          color: #10213f;
          font-size: 14px;
        }

        .chat-header span {
          display: block;
          color: #22a35a;
          font-size: 10px;
          margin-top: 4px;
        }

        .chat-body {
          height: 320px;
          overflow-y: auto;
          padding: 16px;
        }

        .chat-input {
          display: flex;
          gap: 8px;
          padding: 12px;
          border-top: 1px solid #edf0f5;
        }

        .chat-input input {
          flex: 1;
          border: 1px solid #dfe6f0;
          border-radius: 8px;
          padding: 10px;
          outline: none;
        }

        .chat-input button {
          border: 0;
          background: #2563eb;
          color: white;
          border-radius: 8px;
          padding: 0 15px;
          font-weight: 750;
        }
      `}</style>

      <div className="chat-header">
        <strong>PayPilot AI Assistant</strong>
        <span>● AI READY</span>
      </div>

      <div className="chat-body">
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            role={message.role}
            message={message.text}
          />
        ))}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Ask PayPilot..."
        />

        <button onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;
import React from "react";

function ChatMessage({ message, role = "assistant" }) {
  const isUser = role === "user";

  return (
    <div
      className={
        isUser
          ? "chat-message user-message"
          : "chat-message assistant-message"
      }
    >
      <style>{`
        .chat-message {
          display: flex;
          margin-bottom: 12px;
        }

        .user-message {
          justify-content: flex-end;
        }

        .message-bubble {
          max-width: 78%;
          padding: 11px 14px;
          border-radius: 12px;
          font-size: 12px;
          line-height: 1.55;
        }

        .assistant-message .message-bubble {
          background: #f1f5f9;
          color: #334155;
        }

        .user-message .message-bubble {
          background: #2563eb;
          color: white;
        }
      `}</style>

      <div className="message-bubble">
        {message}
      </div>
    </div>
  );
}

export default ChatMessage;
import React, { useEffect, useRef } from "react";
import "./ChatBox.css";

// GIF URLs for yoga poses (using free placeholder gifs)
const gifMap = {
  "cat-cow": "https://media.giphy.com/media/l0HlWy9x8FZo0XO1i/giphy.gif",
  "prenatal-yoga": "https://media.giphy.com/media/3ohzdKGP19U8lVfE6Y/giphy.gif"
};

function ChatBox({ messages }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chatbox-container">
      {messages.length === 0 ? (
        <div className="empty-chat">
          <div className="empty-icon">👋</div>
          <p className="empty-text">Start speaking to chat with Maa!</p>
          <p className="empty-subtext">Ask about yoga, nutrition, symptoms, and more...</p>
        </div>
      ) : (
        <div className="messages-list">
          {messages.map((msg, i) => (
            <div key={i} className={`message-wrapper ${msg.role === "User" ? "user" : "ai"}`}>
              <div className="message-bubble">
                <div className="message-text">
                  {msg.text.split('\n').map((line, idx) => (
                    <span key={idx}>
                      {line}
                      <br />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
      )}
    </div>
  );
}

export default ChatBox;

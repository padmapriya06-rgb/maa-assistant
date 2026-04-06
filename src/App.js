import React, { useEffect, useState } from "react";
import VoiceInput from "./components/VoiceInput";
import ChatBox from "./components/ChatBox";
import Avatar from "./components/Avatar";
import { initAI, getAIResponse } from "./ai";
import { speak } from "./utils/speak";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initialize instantly - no model download
    initAI();
  }, []);

  const handleUserText = async (text) => {
    setMessages((prev) => [...prev, { role: "User", text }]);
    setLoading(true);

    const reply = await getAIResponse(text);

    setMessages((prev) => [...prev, { role: "AI", text: reply }]);
    setLoading(false);

    speak(reply, setSpeaking);
  };

  return (
    <div className="app-container">
      {/* Left Side - Avatar */}
      <div className="avatar-section">
        <div className="avatar-header">👩 Maa Assistant</div>
        <Avatar speaking={speaking} />
        <div className="avatar-status">
          {speaking ? "🔊 Speaking..." : "👂 Listening..."}
        </div>
      </div>

      {/* Right Side - Chat */}
      <div className="chat-section">
        <div className="chat-header">
          <h2>💬 Chat</h2>
          <p className="tagline">Your Pregnancy Companion</p>
        </div>
        <ChatBox messages={messages} />
        {loading && <div className="thinking">Thinking... 💭</div>}
        <VoiceInput onText={handleUserText} disabled={loading} />
      </div>
    </div>
  );
}

export default App;

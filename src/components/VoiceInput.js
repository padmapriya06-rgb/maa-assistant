import React, { useState } from "react";
import "./VoiceInput.css";

function VoiceInput({ onText, disabled }) {
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in your browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setIsListening(false);
      onText(text);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="voice-input-container">
      <button
        className={`voice-btn ${isListening ? 'listening' : ''} ${disabled ? 'disabled' : ''}`}
        onClick={startListening}
        disabled={disabled || isListening}
      >
        <span className="btn-icon">
          {isListening ? '🔴' : '🎤'}
        </span>
        <span className="btn-text">
          {isListening ? 'Listening...' : 'Speak'}
        </span>
      </button>
      <p className="voice-hint">
        {isListening ? 'Speak your question...' : 'Click to ask a question'}
      </p>
    </div>
  );
}

export default VoiceInput;

import React from "react";
import "./Avatar.css";

function Avatar({ speaking }) {
  return (
    <div className="avatar-container">
      <svg 
        width="220" 
        height="280" 
        viewBox="0 0 220 280" 
        className={`avatar-svg ${speaking ? 'speaking' : ''}`}
      >
        {/* Background glow */}
        <defs>
          <radialGradient id="skinGradient" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#f5d5b8" />
            <stop offset="100%" stopColor="#daa566" />
          </radialGradient>
          <radialGradient id="hairGradient" cx="40%" cy="30%">
            <stop offset="0%" stopColor="#4a3728" />
            <stop offset="100%" stopColor="#2d2318" />
          </radialGradient>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Head shadow */}
        <ellipse cx="110" cy="95" rx="48" ry="50" fill="rgba(0,0,0,0.08)" />

        {/* Hair - Long, flowing */}
        <path d="M 62 95 Q 60 60 110 50 Q 160 60 158 95 L 158 110 Q 110 120 62 110 Z" 
              fill="url(#hairGradient)" filter="url(#shadow)" />
        
        {/* Hair side strands */}
        <path d="M 62 95 Q 55 90 50 110 Q 48 140 60 160" 
              fill="none" stroke="#4a3728" strokeWidth="8" opacity="0.6" />
        <path d="M 158 95 Q 165 90 170 110 Q 172 140 160 160" 
              fill="none" stroke="#4a3728" strokeWidth="8" opacity="0.6" />

        {/* Face - Circular with gradient */}
        <circle cx="110" cy="95" r="48" fill="url(#skinGradient)" filter="url(#shadow)" />

        {/* Face details - Subtle shading */}
        <ellipse cx="110" cy="95" r="48" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="2" />

        {/* Ears */}
        <ellipse cx="62" cy="95" rx="8" ry="20" fill="#daa566" />
        <ellipse cx="158" cy="95" rx="8" ry="20" fill="#daa566" />

        {/* Left Eye */}
        <ellipse cx="90" cy="80" rx="10" ry="13" fill="white" />
        <circle cx="90" cy="82" r="7" fill="#6b4423" />
        <circle cx="92" cy="80" r="3" fill="white" />
        
        {/* Right Eye */}
        <ellipse cx="130" cy="80" rx="10" ry="13" fill="white" />
        <circle cx="130" cy="82" r="7" fill="#6b4423" />
        <circle cx="132" cy="80" r="3" fill="white" />

        {/* Eyebrows - Expressive */}
        <path d="M 78 68 Q 90 64 102 68" stroke="#4a3728" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 118 68 Q 130 64 142 68" stroke="#4a3728" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Nose - Soft */}
        <path d="M 110 82 L 110 100" stroke="#c89968" strokeWidth="2" opacity="0.6" />

        {/* Mouth - Beautiful smile */}
        {speaking ? (
          // Speaking mouth - Open
          <ellipse cx="110" cy="115" rx="14" ry="18" fill="#d68a8a" />
        ) : (
          // Smiling mouth
          <path d="M 96 110 Q 110 120 124 110" stroke="#8b4545" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        )}

        {/* Cheeks - Blush */}
        <circle cx="70" cy="100" r="8" fill="rgba(255, 170, 170, 0.4)" />
        <circle cx="150" cy="100" r="8" fill="rgba(255, 170, 170, 0.4)" />

        {/* Neck */}
        <rect x="105" y="138" width="10" height="18" fill="url(#skinGradient)" />

        {/* Upper body - Purple dress */}
        <path d="M 62 155 Q 62 160 70 220 L 150 220 Q 158 160 158 155 Q 110 150 62 155 Z" 
              fill="#9b59b6" filter="url(#shadow)" />

        {/* Dress gradient for depth */}
        <path d="M 62 155 Q 62 160 70 220 L 150 220 Q 158 160 158 155 Q 110 150 62 155 Z" 
              fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

        {/* Arms */}
        <ellipse cx="50" cy="160" rx="10" ry="45" fill="url(#skinGradient)" 
                 transform="rotate(-20 50 160)" filter="url(#shadow)" />
        <ellipse cx="170" cy="160" rx="10" ry="45" fill="url(#skinGradient)" 
                 transform="rotate(20 170 160)" filter="url(#shadow)" />

        {/* Hands */}
        <circle cx="38" cy="205" r="9" fill="url(#skinGradient)" filter="url(#shadow)" />
        <circle cx="182" cy="205" r="9" fill="url(#skinGradient)" filter="url(#shadow)" />

        {/* Heart symbol on dress (care symbol) */}
        <path d="M 110 175 L 115 170 Q 118 168 120 170 L 120 178 Q 115 180 110 182 Q 105 180 100 178 L 100 170 Q 102 168 105 170 Z" 
              fill="#ff69b4" opacity="0.8" />

        {/* Speaking animation - pulsing waves */}
        {speaking && (
          <>
            <circle cx="110" cy="95" r="60" fill="none" stroke="rgba(255, 192, 203, 0.6)" 
                    strokeWidth="2" className="pulse-wave pulse-1" />
            <circle cx="110" cy="95" r="70" fill="none" stroke="rgba(255, 192, 203, 0.4)" 
                    strokeWidth="2" className="pulse-wave pulse-2" />
          </>
        )}

        <style>{`
          @keyframes pulse {
            0% {
              r: 60;
              opacity: 0.8;
            }
            100% {
              r: 85;
              opacity: 0;
            }
          }
          
          @keyframes pulse2 {
            0% {
              r: 70;
              opacity: 0.6;
            }
            100% {
              r: 95;
              opacity: 0;
            }
          }

          .pulse-wave {
            animation: pulse 1.5s infinite ease-out;
          }

          .pulse-wave.pulse-2 {
            animation: pulse2 1.5s infinite ease-out 0.3s;
          }

          .avatar-svg.speaking circle:nth-last-child(2),
          .avatar-svg.speaking circle:nth-last-child(1) {
            animation: pulse 1.5s infinite ease-out, pulse2 1.5s infinite ease-out 0.3s;
          }
        `}</style>
      </svg>
    </div>
  );
}

export default Avatar;

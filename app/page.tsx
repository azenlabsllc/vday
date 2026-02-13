"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const LOVE_EMOJIS = ["💖", "💕", "💗", "💓", "💘", "💝", "🌹", "😍", "🥰", "✨"];

function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
            fontSize: `${14 + Math.random() * 20}px`,
            opacity: 0.15 + Math.random() * 0.3,
          }}
        >
          {LOVE_EMOJIS[Math.floor(Math.random() * LOVE_EMOJIS.length)]}
        </span>
      ))}
    </div>
  );
}

function ConfettiExplosion() {
  const confettiPieces = Array.from({ length: 80 }).map((_, i) => {
    const colors = ["#ff6b81", "#ff4757", "#ff6348", "#ffa502", "#ff6b6b", "#ee5a24", "#f8a5c2", "#f78fb3", "#e056fd", "#be2edd"];
    return (
      <div
        key={i}
        className="confetti-piece"
        style={{
          left: `${50 + (Math.random() - 0.5) * 10}%`,
          top: `${50 + (Math.random() - 0.5) * 10}%`,
          backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          "--tx": `${(Math.random() - 0.5) * 600}px`,
          "--ty": `${-Math.random() * 800 - 100}px`,
          "--rot": `${Math.random() * 1080}deg`,
          animationDelay: `${Math.random() * 0.3}s`,
          width: `${6 + Math.random() * 8}px`,
          height: `${6 + Math.random() * 8}px`,
          borderRadius: Math.random() > 0.5 ? "50%" : "2px",
        } as React.CSSProperties}
      />
    );
  });

  return <div className="confetti-container">{confettiPieces}</div>;
}

const yesOptions = [
  { text: "Yes! 💖", size: "large" },
  { text: "Absolutely! 🥰", size: "medium" },
  { text: "Of course! 💕", size: "medium" },
  { text: "Obviously yes! 😍", size: "small" },
  { text: "A thousand times yes! 💗", size: "large" },
  { text: "Do you even have to ask? 🌹", size: "small" },
];

export default function ValentinePage() {
  const router = useRouter();
  const [showConfetti, setShowConfetti] = useState(false);

  const handleYes = () => {
    setShowConfetti(true);
    setTimeout(() => {
      router.push("/gift");
    }, 2000);
  };

  return (
    <div className="valentine-page">
      <FloatingHearts />
      {showConfetti && <ConfettiExplosion />}

      <div className="valentine-content">
        <div className="bear-emoji pulse-slow">🧸</div>
        <h1 className="valentine-title">Will You Be My Valentine?</h1>
        <p className="valentine-subtitle">
          I have a special surprise for you... 💝
        </p>

        <div className="yes-grid">
          {yesOptions.map((opt, i) => (
            <button
              key={i}
              onClick={handleYes}
              className={`yes-btn yes-btn-${opt.size}`}
              style={{ animationDelay: `${0.3 + i * 0.12}s` }}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
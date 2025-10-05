import React, { useEffect } from "react";
import confetti from "canvas-confetti";

export default function BirthdayBox() {
  useEffect(() => {
    const duration = 15000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        startVelocity: 35,
        spread: 360,
        ticks: 60,
        colors: ["#040404ff", "#ffd700", "#00ffff", "#ff4500", "#39ff14"],
        origin: { x: Math.random(), y: Math.random() - 0.2 },
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };

    frame();
  }, []);

  return (
    <div className="birthday-box">
      {/* ✨ Floating Neon Lights */}
      <div className="party-lights">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      {/* 🎵 Moving Background Waves */}
      <div className="neon-waves">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      {/* 🎂 Cake Section */}
      <div className="cake-table">
        <img src="/images/ccc.png" alt="Birthday Cake" className="cake" />
        <div className="table-glow"></div>
      </div>

      {/* 🎉 Main Title */}
      <h2>💖 Happy Birthday Mai 💖</h2>

      {/* 🌟 New Image with Mask */}
      <div className="birthday-image">
        <img src="/images/logo.png" alt="Celebration" />
        <div className="image-mask"></div>
      </div>

      {/* 🔊 DJ Equalizer */}
      <div className="dj-waves">
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      {/* 🎈 Balloons */}
      <div className="balloons">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className={`balloon b${(i % 6) + 1}`} />
        ))}
      </div>
    </div>
  );
}

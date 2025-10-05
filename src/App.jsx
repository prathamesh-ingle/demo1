import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Carousel from "./components/Carousel";
import BirthdayBox from "./components/BirthdayBox";
import MusicPlayer from "./components/MusicPlayer";

export default function App() {
  const [musicReady, setMusicReady] = useState(false);
  const [tapped, setTapped] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [confetti, setConfetti] = useState([]);

  // Cursor and heart state
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  // Enable music on first interaction
  useEffect(() => {
    const enableMusic = () => {
      handleTap();
      window.removeEventListener("click", enableMusic);
      window.removeEventListener("touchstart", enableMusic);
    };

    window.addEventListener("click", enableMusic, { passive: true });
    window.addEventListener("touchstart", enableMusic, { passive: true });

    return () => {
      window.removeEventListener("click", enableMusic);
      window.removeEventListener("touchstart", enableMusic);
    };
  }, []);

  // Cursor tracking & spawn particles
  useEffect(() => {
    const moveCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      spawnParticle(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const spawnParticle = (x, y) => {
    const id = Math.random();
    const size = Math.random() * 8 + 8;
    const dx = Math.random() * 60 - 30;
    const dy = Math.random() * -80 - 40;
    setParticles((prev) => [...prev, { id, x, y, dx, dy, size }]);
    setTimeout(() => setParticles((prev) => prev.filter((p) => p.id !== id)), 1800);
  };

  const handleTap = () => {
    if (tapped) return;
    setTapped(true);

    // Generate confetti
    setConfetti(Array.from({ length: 30 }, (_, i) => i));

    // Countdown before music starts
    let counter = 3;
    setCountdown(counter);
    const interval = setInterval(() => {
      counter -= 1;
      setCountdown(counter);
      if (counter === 0) {
        clearInterval(interval);
        setMusicReady(true);
      }
    }, 700);
  };

  return (
    <div className="app">
      <Header />
      <div className="main-section">
        <Carousel />
        <BirthdayBox />

        {musicReady && <MusicPlayer src="/images/music.mp3" />}

        {!musicReady && (
          <div className="music-overlay" onClick={handleTap} onTouchStart={handleTap}>
            <div className="music-animation">
              <div className="circle"></div>
              <div className="circle"></div>
              <div className="circle"></div>
              <div className="note">🎵</div>
              <div className="note">🎶</div>
              <div className="note">🎷</div>
              <div className="note">🎶</div>
              <div className="note">🎷</div>
              <div className="note">🎺</div>
            </div>

            <p className="tap-text countdown">
              {tapped
                ? countdown > 0
                  ? <span key={countdown} className="count">{countdown}</span>
                  : "🎉 Go! 🎉"
                : "Tap to Start the Party!"}
            </p>

            {confetti.map((i) => (
              <div key={i} className="confetti" style={{ "--i": i }}></div>
            ))}
          </div>
        )}

        {/* ✨ Glowing Heart Cursor + Sparkle Trail */}
        <div
          className="heart-cursor"
          style={{ left: cursorPos.x, top: cursorPos.y }}
        ></div>
        {particles.map((p) => (
          <div
            key={p.id}
            className="heart-particle"
            style={{
              left: p.x,
              top: p.y,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              width: `${p.size}px`,
              height: `${p.size}px`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

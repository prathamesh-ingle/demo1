import React, { useState, useEffect } from "react";

const slides = [
  { img: "/images/a.png", title: "Let's Celebrate💛!", subtitle: "💕Chotu🤩" },
  { img: "/images/bb.png", title: "It's Your 🎂 Birthday", subtitle: " Champ🤗!" },
  { img: "/images/c.jpg", title: "💐Epic Movements💐", subtitle: "Unforgettable moments💖" },
  { img: "/images/d.jpg", title: "🥂Cheers🥰!", subtitle: "✨May your dreams bloom into reality💫" },
];

export default function UltraPartyCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="ultra-party-carousel">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`slide ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.img})` }}
        >
          <div className="overlay"></div>

          <div className="text-content">
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
          </div>

          {/* Particles */}
          <div className="particles">
            {[...Array(80)].map((_, idx) => (
              <div key={idx} className="particle" style={{
                "--x": Math.random() * 100 + "vw",
                "--y": Math.random() * -100 + "vh",
                "--size": Math.random() * 6 + 2 + "px",
                "--duration": Math.random() * 5 + 5 + "s",
                "--delay": Math.random() * 5 + "s",
                "--color": `hsl(${Math.random() * 360}, 100%, 70%)`
              }}/>
            ))}
          </div>

          
        </div>
      ))}

      {/* Dots */}
      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

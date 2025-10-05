import React from "react";

export default function Header() {
  const title = [
    { text: "M", color: "orange" },
    { text: "ayuri", color: "limegreen" },
    { text: "S", color: "orange" },
    { text: "hinde", color: "gold" }
  ];

  return (
    <header>
      <nav>
        <a href="/">
          {title.map((part, i) =>
            part.text.split("").map((char, j) => (
              <span
                key={i + "-" + j}
                style={{ color: part.color, animationDelay: `${(i * 5 + j) * 0.1}s` }}
              >
                {char}
              </span>
            ))
          )}
        </a>
      </nav>
    </header>
  );
}

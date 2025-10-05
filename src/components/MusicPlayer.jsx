import React, { useRef, useState, useEffect } from "react";

export default function MusicPlayer({ src }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.7; // softer bg music
      audio.play().catch(() => {}); // try autoplay
    }

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };
    audio.addEventListener("timeupdate", updateProgress);
    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, []);

  return (
    <div className="music-player">
      <audio ref={audioRef} src={src} autoPlay loop playsInline />
      <div className="progress-bar">
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="controls">
        <button onClick={togglePlay}>{playing ? "⏸ Pause" : "▶ Play"}</button>
      </div>
    </div>
  );
}

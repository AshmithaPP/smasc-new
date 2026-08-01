"use client";

import { useState, useEffect } from "react";

export default function VideoController() {
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = document.getElementById("hero-video");
    if (video) {
      if (isPlaying) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  }, [isPlaying]);

  return (
    <button
      className="video-control-btn"
      id="video-toggle"
      title={isPlaying ? "Pause Campus Video" : "Play Campus Video"}
      onClick={() => setIsPlaying(!isPlaying)}
    >
      {isPlaying ? (
        /* Pause Icon */
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f6d12e"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon-sz-sm"
        >
          <rect x="14" y="4" width="4" height="16" rx="1" />
          <rect x="6" y="4" width="4" height="16" rx="1" />
        </svg>
      ) : (
        /* Play Icon */
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f6d12e"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon-sz-sm"
        >
          <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
      )}
    </button>
  );
}

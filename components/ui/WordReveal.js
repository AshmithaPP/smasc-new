"use client";

import { useEffect, useState, useRef } from "react";

/**
 * Reusable component to reveal text word-by-word with a fade-in + upward motion
 * as it enters the viewport.
 * 
 * @param {string} text - The input text paragraph to animate.
 * @param {string} className - Optional tailwind/css classes.
 * @param {number} delayStep - Delay step in ms between each word reveal (default 25ms).
 */
export default function WordReveal({ text, className = "", delayStep = 25 }) {
  const words = text.trim().split(/\s+/);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {words.map((word, i) => {
        const isQuote = word === "“" || word === "”";
        let quoteStyles = "";
        let marginStyle = "0.28em";

        if (isQuote) {
          quoteStyles = "text-[#f6d12e] font-serif font-extrabold";
          marginStyle = word === "“" ? "0.12em" : "0.28em";
        }

        return (
          <span
            key={i}
            className={`inline-block transition-all duration-600 cubic-bezier(0.16, 1, 0.3, 1) transform ${quoteStyles} ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
            style={{
              transitionDelay: `${i * delayStep}ms`,
              marginRight: marginStyle,
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

"use client";
import { useEffect, useState } from "react";

/**
 * AnimatedCounter component counts up to a target number when rendered.
 * 
 * Props:
 *  - end: The target number to count to.
 *  - duration: Duration of the animation in milliseconds.
 *  - suffix: String to append after the number (e.g. "+", "%").
 */
export default function AnimatedCounter({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    let cancelled = false;

    const step = (timestamp) => {
      if (cancelled) return;
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);

    return () => {
      cancelled = true;
    };
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}

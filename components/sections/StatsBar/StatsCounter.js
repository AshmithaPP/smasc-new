"use client";

import { useEffect, useRef } from "react";

/**
 * StatsCounter — Client Component.
 *
 * Watches the grid via IntersectionObserver and animates
 * each counter from 0 → target when the section enters the viewport.
 * Runs only once (unobserve after first trigger) — exact behaviour
 * matching smasc-new-design3/script.js lines 100-144.
 */

const STATS = [
  { id: "stat-faculty",   target: 100, suffix: "%", title: "Faculty Mentorship",  subtitle: "Experienced Educators" },
  { id: "stat-programs",  target: 14,  suffix: "+", title: "Degree Programs",     subtitle: "Univ of Madras Syllabus" },
  { id: "stat-placement", target: 95,  suffix: "%", title: "Placement Success",   subtitle: "Top Chennai Recruiters" },
  { id: "stat-years",     target: 25,  suffix: "+", title: "Years of Excellence", subtitle: "Established in 2001" },
];

const ICONS = {
  "stat-faculty": (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      className="stats-card-icon" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  "stat-programs": (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      className="stats-card-icon" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  ),
  "stat-placement": (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      className="stats-card-icon" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  "stat-years": (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      className="stats-card-icon" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

const ANIMATION_DURATION = 1800; // ms — matches design3
const STEPS = 60;

export default function StatsCounter() {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const counters = grid.querySelectorAll("[data-target]");
    if (!counters.length) return;

    const runCounterAnimation = () => {
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-target"), 10);
        const suffix = counter.getAttribute("data-suffix") || "";
        let start = 0;
        const increment = target / STEPS;
        const stepTime = ANIMATION_DURATION / STEPS;

        const timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            counter.textContent = target + suffix;
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(start) + suffix;
          }
        }, stepTime);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounterAnimation();
            observer.unobserve(entry.target); // Trigger only once
          }
        });
      },
      { root: null, threshold: 0.15, rootMargin: "-40px" }
    );

    observer.observe(grid);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="stats-card-grid" ref={gridRef}>
      {STATS.map((stat) => (
        <div key={stat.id} className="stats-card" id={stat.id}>
          {ICONS[stat.id]}
          <span
            className="stats-count-number"
            data-target={stat.target}
            data-suffix={stat.suffix}
          >
            {/* Initial value shown before JS runs */}
            0{stat.suffix}
          </span>
          <span className="stats-card-title">{stat.title}</span>
          <span className="stats-card-subtitle">{stat.subtitle}</span>
        </div>
      ))}
    </div>
  );
}

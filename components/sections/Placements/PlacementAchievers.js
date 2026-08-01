"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import "./PlacementAchievers.css";

const achieversData = [
  {
    id: 0,
    name: "R. Kirthika",
    role: "Software Engineer",
    company: "Capgemini",
    package: "12 LPA",
    course: "B.Sc Computer Science ('23)",
    department: "Department of Computer Science & AI",
    image: "/images/placement/14.png",
    link: "#courses"
  },
  {
    id: 1,
    name: "V. Anand Kumar",
    role: "Financial Analyst",
    company: "Piramal Finance",
    package: "10.5 LPA",
    course: "B.Com Accounting ('22)",
    department: "Department of Commerce & Management",
    image: "/images/placement/15.png",
    link: "#courses"
  },
  {
    id: 2,
    name: "S. Divya",
    role: "UI/UX Specialist",
    company: "Schneider Electric",
    package: "14 LPA",
    course: "B.Sc Visual Comm ('23)",
    department: "Department of Visual Communication",
    image: "/images/placement/16.png",
    link: "#courses"
  }
];

export default function PlacementAchievers() {
  const scrollContainerRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const width = scrollContainerRef.current.clientWidth;
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      const index = Math.round(scrollLeft / width);
      if (index >= 0 && index < achieversData.length) {
        setActiveDot(index);
      }
    }
  };

  const scrollToCard = (index) => {
    if (scrollContainerRef.current) {
      const cardEl = scrollContainerRef.current.children[index];
      if (cardEl) {
        cardEl.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "start"
        });
        setActiveDot(index);
      }
    }
  };

  return (
    <section id="placement-achievers" className="achievers-section" aria-label="Placement Achievers">
      <div className="placement-container">
        
        {/* Section Header */}
        <div className="achievers-header">
          <div>
            <span className="eyebrow on-dark" style={{ color: "#ffb900", background: "rgba(255, 255, 255, 0.1)", display: "inline-block", fontSize: "10.5px", fontWeight: "900", letterSpacing: "0.15em", padding: "6px 16px", borderRadius: "999px", textTransform: "uppercase", marginBottom: "16px", fontFamily: "var(--font-ui)" }}>
              Student Success Stories
            </span>
            <h2 className="achievers-main-title">
              Placement Achievers
            </h2>
          </div>

          {/* Slider Controls */}
          <div className="slider-controls">
            <button
              onClick={() => scroll("left")}
              className="slider-arrow"
              title="Previous Achiever"
              aria-label="Previous story"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18 L9 12 L15 6" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              className="slider-arrow"
              title="Next Achiever"
              aria-label="Next story"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18 L15 12 L9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Achievers Cards Grid */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="achievers-grid"
        >
          {achieversData.map((student) => (
            <div key={student.id} className="achiever-card">
              
              <Image
                src={student.image}
                alt={`${student.name} Placement Achiever`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="achiever-photo"
                priority
              />

              <div className="achiever-overlay"></div>

              <div className="achiever-details">
                <h4 className="achiever-name">
                  {student.name}
                </h4>
                
                <p className="achiever-role">
                  {student.role} • {student.company} ({student.package})
                </p>
                
                <p className="achiever-dept">
                  {student.course}
                </p>
                
                <p className="achiever-college">
                  {student.department}
                </p>

                <div className="achiever-cta-wrap">
                  <a href={student.link} className="achiever-cta">
                    <span className="icon-circle">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                      </svg>
                    </span>
                    <span>View Program</span>
                  </a>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Dot Indicators for Mobile Carousel */}
        <div className="achievers-dots">
          {achieversData.map((student) => (
            <button
              key={student.id}
              onClick={() => scrollToCard(student.id)}
              className={`achiever-dot ${activeDot === student.id ? "active" : ""}`}
              aria-label={`Go to achiever slide ${student.id + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

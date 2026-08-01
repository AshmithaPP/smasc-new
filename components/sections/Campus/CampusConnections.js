"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import "./CampusConnections.css";

const slideImages = [
  "/images/events/1.png",
  "/images/events/8.png",
  "/images/events/11.png",
  "/images/events/12.png"
];

const slidesData = [
  {
    id: 0,
    quote: '"Choosing Sri Muthukumaran Arts and Science College was one of the best decisions of my academic journey. The experienced faculty, excellent learning environment, placement support, and extracurricular opportunities helped me build confidence and prepare for my career."',
    name: "M. Kavitha",
    program: "Final Year Student, B.Sc Computer Science",
    college: "Sri Muthukumaran Arts and Science College",
    image: "/images/events/1.png"
  },
  {
    id: 1,
    quote: '"The hands-on technical symposiums, coding hackathons, and placement training at SMASC gave me the skills needed to land a Software Engineer role at Capgemini with a 12 LPA package!"',
    name: "V. Rajesh",
    program: "Final Year Student, B.Sc Artificial Intelligence",
    college: "Sri Muthukumaran Arts and Science College",
    image: "/images/events/8.png"
  },
  {
    id: 2,
    quote: '"Muthoos Utsav and our annual athletic championships taught me leadership, teamwork, and sportsmanship. SMASC provides a truly holistic campus environment for overall growth."',
    name: "S. Divya",
    program: "Final Year Student, B.Sc Visual Communication",
    college: "Sri Muthukumaran Arts and Science College",
    image: "/images/events/11.png"
  },
  {
    id: 3,
    quote: '"The commerce faculty and mentorship programs helped me understand corporate finance, industry compliance, and accounting practices thoroughly."',
    name: "P. Ananya",
    program: "Final Year Student, B.Com General & BBA",
    college: "Sri Muthukumaran Arts and Science College",
    image: "/images/events/12.png"
  }
];

export default function CampusConnections() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const autoSlideIntervalRef = useRef(null);

  const totalSlides = slidesData.length;

  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    autoSlideIntervalRef.current = setInterval(nextSlide, 5000);
  };

  const stopAutoSlide = () => {
    if (autoSlideIntervalRef.current) {
      clearInterval(autoSlideIntervalRef.current);
    }
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const leftPeekIndex = (activeSlide - 1 + totalSlides) % totalSlides;
  const rightPeekIndex = (activeSlide + 1) % totalSlides;

  return (
    <section
      id="campus-connections"
      className="connections-section"
      onMouseEnter={stopAutoSlide}
      onMouseLeave={startAutoSlide}
      aria-label="Campus Connections Testimonials"
    >
      <div className="placement-container">
        
        {/* Section Heading */}
        <div className="connections-title-wrap">
          <h2 className="connections-title">
            CAMPUS <span className="serif-italic">connections</span>
          </h2>
        </div>

        {/* Connections Slider Layout */}
        <div className="connections-slider">
          
          {/* A. Left peeking card (Click to slide prev) */}
          <div className="peek-card peek-left" onClick={prevSlide}>
            <Image
              src={slideImages[leftPeekIndex]}
              alt="Previous Event Peek"
              fill
              sizes="20vw"
              className="peek-img"
            />
            <div className="peek-overlay" />
          </div>

          {/* B. Center Active Card containing active slide details */}
          <div className="active-card">
            {slidesData.map((slide) => (
              <div
                key={slide.id}
                className={`connection-slide ${slide.id === activeSlide ? "active" : ""}`}
              >
                {/* Details layout left */}
                <div className="slide-left">
                  <span className="quote-mark">“</span>
                  
                  <p className="slide-quote">
                    {slide.quote}
                  </p>
                  
                  <div className="slide-student-info">
                    <h4 className="student-name">{slide.name}</h4>
                    <p className="student-program">{slide.program}</p>
                    <p className="student-college">{slide.college}</p>
                  </div>

                  <div className="slide-cta">
                    <button
                      className="watch-tour-btn"
                      onClick={() => setShowModal(true)}
                    >
                      <span className="play-circle">▶</span>
                      <span>Watch Campus Tour</span>
                    </button>
                  </div>
                </div>

                {/* Event photo layout right */}
                <div className="slide-right">
                  <Image
                    src={slide.image}
                    alt={`Campus Connections ${slide.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="slide-img"
                    priority={slide.id === 0}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* C. Right peeking card (Click to slide next) */}
          <div className="peek-card peek-right" onClick={nextSlide}>
            <Image
              src={slideImages[rightPeekIndex]}
              alt="Next Event Peek"
              fill
              sizes="20vw"
              className="peek-img"
            />
            <div className="peek-overlay" />
          </div>

        </div>

        {/* Slider Navigation Row (Pagination and Controls) */}
        <div className="connections-nav-row">
          
          {/* Pagination Indicators */}
          <div className="dots-indicators">
            {slidesData.map((slide) => (
              <button
                key={slide.id}
                onClick={() => goToSlide(slide.id)}
                className={`dot-btn ${slide.id === activeSlide ? "active" : ""}`}
              >
                {slide.id + 1}
              </button>
            ))}
          </div>

          {/* Controls Trigger Arrows */}
          <div className="arrow-buttons">
            <button
              onClick={prevSlide}
              className="slider-arrow"
              title="Previous Slide"
              aria-label="Previous slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18 L9 12 L15 6" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="slider-arrow"
              title="Next Slide"
              aria-label="Next slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18 L15 12 L9 6" />
              </svg>
            </button>
          </div>

        </div>

      </div>

      {/* D. Video Tour Modal Popup */}
      {showModal && (
        <div
          className="video-modal-backdrop"
          onClick={() => setShowModal(false)}
        >
          <div
            className="video-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              className="video-modal-close-btn"
              onClick={() => setShowModal(false)}
              aria-label="Close modal"
            >
              ×
            </button>

            {/* Embedded Video Player */}
            <iframe
              className="video-iframe"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Campus Tour Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const toggleAccordion = (name) => {
    setActiveAccordion(activeAccordion === name ? null : name);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`smasc-header ${isScrolled ? "is-scrolled" : ""}`} id="main-header">

      {/* A. Top Utility Bar (Desktop: lg-block, Mobile/Tablet: simplified) */}
      <div className="top-utility-bar">

        {/* Desktop Split Utility Bar */}
        <div className="utility-desktop-grid">
          {/* Left Utility Section */}
          <div className="utility-left">
            {/* Left side utility links removed as requested */}
          </div>

          {/* Center Shield Spacer (matches badge width: 350px) */}
          <div className="utility-center-spacer"></div>

          {/* Right Utility Section */}
          <div className="utility-right">
            <div className="utility-nav-links" style={{ gap: "12px" }}>
              <Link href="#placement-achievers" className="utility-link">Training &amp; Placement Cell</Link>
              <Link href="#about" className="utility-link">Committees</Link>
              <Link href="#admissions" className="nav-yellow-btn">Admission Enquiry</Link>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Utility Bar (Shown on smaller screens) */}
        <div className="utility-mobile-flex">
          <div className="utility-mobile-left">
            {/* Left side mobile utility links removed as requested */}
          </div>
          <div className="utility-mobile-right">
            <Link href="#contact" className="utility-mobile-link">CONTACT US</Link>
          </div>
        </div>

      </div>

      {/* B. Curvy Shield Badge (Centers logo overlapping utility bar and main nav) */}
      <div className="shield-badge-container">
        <Link href="/" className="shield-link-group">
          {/* SVG Shield Background Shape */}
          <div className="shield-svg-shape">
            <svg viewBox="0 0 350 114" className="shield-svg" preserveAspectRatio="none">
              <path d="M 0 0 L 350 0 L 350 66 C 350 90 305 102 175 114 C 45 102 0 90 0 66 Z" />
            </svg>
          </div>
          {/* Logo Image Overlay */}
          <div className="shield-logo-wrap">
            <Image
              src="/images/logo/logo.png"
              alt="Sri Muthukumaran Arts and Science College Official Logo"
              className="shield-logo-img"
              width={350}
              height={114}
              priority
            />
          </div>
        </Link>
      </div>

      {/* C. Main Navbar Row */}
      <div className="main-navbar-row" id="navbar-row">
        <div className="navbar-container">

          {/* Desktop Layout */}
          <div className="navbar-desktop-flex">

            {/* Left Nav Menu */}
            <nav className="nav-menu-col nav-col-left">
              <Link href="/" className="main-nav-link">HOME</Link>

              {/* Hover Dropdown for ABOUT US */}
              <div className="nav-dropdown-wrapper">
                <span className="main-nav-link nav-dropdown-trigger">
                  ABOUT US <span className="dropdown-caret">▼</span>
                </span>
                <div className="nav-dropdown-menu">
                  <Link href="/about-trust" className="dropdown-link">About Trust</Link>
                  <Link href="/about-college" className="dropdown-link">About College</Link>
                  <Link href="/management-desk" className="dropdown-link">Management Desk</Link>
                  <Link href="/principal-message" className="dropdown-link">Principal's Message</Link>
                </div>
              </div>

              {/* Hover Dropdown for DEPARTMENT */}
              <div className="nav-dropdown-wrapper">
                <span className="main-nav-link nav-dropdown-trigger">
                  DEPARTMENT <span className="dropdown-caret">▼</span>
                </span>
                <div className="nav-dropdown-menu">
                  <Link href="/department/courses-offered" className="dropdown-link">Courses Offered</Link>
                  <Link href="/department/syllabus" className="dropdown-link">Syllabus</Link>
                  <div className="nav-subdropdown-wrapper">
                    <span className="dropdown-link nav-subdropdown-trigger">
                      Faculties <span className="subdropdown-caret">&lt;</span>
                    </span>
                    <div className="nav-subdropdown-menu">
                      <Link href="/department/faculties/shift-i-teaching" className="dropdown-link">Shift-I - Teaching</Link>
                      <Link href="/department/faculties/shift-ii-teaching" className="dropdown-link">Shift-II - Teaching</Link>
                      <Link href="/department/faculties/administrative" className="dropdown-link">Administrative</Link>
                      <Link href="/department/faculties/system-admin" className="dropdown-link">System Admin</Link>
                      <Link href="/department/faculties/maintenance" className="dropdown-link">Maintenance</Link>
                      <Link href="/department/faculties/sweepers" className="dropdown-link">Sweepers</Link>
                      <Link href="/department/faculties/securities" className="dropdown-link">Securities</Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Dropdown for ACADEMIC */}
              <div className="nav-dropdown-wrapper">
                <span className="main-nav-link nav-dropdown-trigger">
                  ACADEMIC <span className="dropdown-caret">▼</span>
                </span>
                <div className="nav-dropdown-menu">
                  <Link href="/academic/attendance" className="dropdown-link">Attendance</Link>
                  <Link href="/academic/rules-and-regulations" className="dropdown-link">Rules &amp; Regulations</Link>
                  <Link href="/academic/model-exam-class-test" className="dropdown-link">Model Exam / Class Test</Link>
                </div>
              </div>
            </nav>

            {/* Centered Logo Placeholder Spacer (width matches shield badge) */}
            <div className="nav-logo-spacer"></div>

            {/* Right Nav Menu */}
            <nav className="nav-menu-col nav-col-right">
              {/* Hover Dropdown for CAMPUS */}
              <div className="nav-dropdown-wrapper">
                <span className="main-nav-link nav-dropdown-trigger">
                  CAMPUS <span className="dropdown-caret">▼</span>
                </span>
                <div className="nav-dropdown-menu">
                  <Link href="/campus/life" className="dropdown-link">Life@Srimuthukumaran</Link>
                  <Link href="/campus/ragging-policy" className="dropdown-link">Ragging Policy</Link>
                  <Link href="/campus/salient-features" className="dropdown-link">Salient Features</Link>
                  <Link href="/campus/transport" className="dropdown-link">Transport Facility</Link>
                  <Link href="/campus/hostel" className="dropdown-link">Hostel Facilities</Link>
                  <Link href="/campus/library" className="dropdown-link">Library</Link>
                  <Link href="/campus/message" className="dropdown-link">Campus Message</Link>
                </div>
              </div>
              {/* Hover Dropdown for ADMISSION */}
              <div className="nav-dropdown-wrapper">
                <span className="main-nav-link nav-dropdown-trigger">
                  ADMISSION <span className="dropdown-caret">▼</span>
                </span>
                <div className="nav-dropdown-menu">
                  <Link href="/admission/procedure" className="dropdown-link">Admission Procedure</Link>
                  <Link href="/admission/selection" className="dropdown-link">Selection Procedure</Link>
                  <Link href="/admission/fees-collection" className="dropdown-link">University Fees Collection</Link>
                  <Link href="/admission/form" className="dropdown-link">Admission Form</Link>
                </div>
              </div>
              {/* Hover Dropdown for CAREERS */}
              <div className="nav-dropdown-wrapper">
                <span className="main-nav-link nav-dropdown-trigger">
                  CAREERS <span className="dropdown-caret">▼</span>
                </span>
                <div className="nav-dropdown-menu">
                  <Link href="/career/placement" className="dropdown-link">Career Placement</Link>
                  <Link href="/career/guidance" className="dropdown-link">Career Guidance</Link>
                </div>
              </div>
              <Link href="/blogs" className="main-nav-link">BLOGS</Link>
              <Link href="/gallery" className="main-nav-link">GALLERY</Link>
              <Link href="#contact" className="cta-apply-btn" id="cta-apply-desktop">CONTACT US</Link>
            </nav>

          </div>

          {/* Mobile Layout Header */}
          <div className="navbar-mobile-flex">
            {/* Left Search Toggle */}
            <button className="mobile-nav-toggle-btn" id="search-toggle-mobile" title="Open Search">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide icon-sz-md">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            {/* Center Spacer for Shield Badge Overlay */}
            <div className="mobile-logo-spacer"></div>

            {/* Right Menu Burger Toggle */}
            <button
              className="mobile-nav-toggle-btn"
              id="menu-toggle-mobile"
              title="Toggle Menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ color: isMenuOpen ? "var(--color-gold)" : "var(--color-primary)" }}
            >
              {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide icon-sz-lg">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide icon-sz-lg">
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>

        </div>

        {/* D. Mobile Drawer Menu (Hidden by default, slides down) */}
        <div className={`mobile-drawer-menu ${isMenuOpen ? "is-open" : ""}`} id="mobile-drawer">
          <div className="mobile-drawer-content">
            <div className="mobile-drawer-vertical-list">
              <Link href="/" className="mobile-drawer-main-link" onClick={() => setIsMenuOpen(false)}>HOME</Link>
              
              {/* ABOUT US Accordion */}
              <div className="mobile-drawer-accordion">
                <button className="mobile-drawer-accordion-btn" onClick={() => toggleAccordion("about")}>
                  ABOUT US <span className="accordion-caret">{activeAccordion === "about" ? "▲" : "▼"}</span>
                </button>
                {activeAccordion === "about" && (
                  <div className="mobile-drawer-sub-links">
                    <Link href="/about-trust" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>ABOUT TRUST</Link>
                    <Link href="/about-college" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>ABOUT COLLEGE</Link>
                    <Link href="/management-desk" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>MANAGEMENT DESK</Link>
                    <Link href="/principal-message" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>PRINCIPAL'S MESSAGE</Link>
                  </div>
                )}
              </div>

              {/* ACADEMICS Accordion */}
              <div className="mobile-drawer-accordion">
                <button className="mobile-drawer-accordion-btn" onClick={() => toggleAccordion("academics")}>
                  ACADEMICS <span className="accordion-caret">{activeAccordion === "academics" ? "▲" : "▼"}</span>
                </button>
                {activeAccordion === "academics" && (
                  <div className="mobile-drawer-sub-links">
                    <Link href="/department/courses-offered" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>COURSES OFFERED</Link>
                    <Link href="/department/syllabus" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SYLLABUS</Link>
                    <Link href="/academic/attendance" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>ATTENDANCE</Link>
                    <Link href="/academic/rules-and-regulations" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>RULES &amp; REGULATIONS</Link>
                    <Link href="/academic/model-exam-class-test" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>MODEL EXAM / CLASS TEST</Link>
                  </div>
                )}
              </div>

              {/* FACULTY Accordion */}
              <div className="mobile-drawer-accordion">
                <button className="mobile-drawer-accordion-btn" onClick={() => toggleAccordion("faculty")}>
                  FACULTY <span className="accordion-caret">{activeAccordion === "faculty" ? "▲" : "▼"}</span>
                </button>
                {activeAccordion === "faculty" && (
                  <div className="mobile-drawer-sub-links">
                    <Link href="/department/faculties/shift-i-teaching" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SHIFT-I TEACHING</Link>
                    <Link href="/department/faculties/shift-ii-teaching" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SHIFT-II TEACHING</Link>
                    <Link href="/department/faculties/administrative" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>ADMINISTRATIVE</Link>
                    <Link href="/department/faculties/system-admin" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SYSTEM ADMIN</Link>
                    <Link href="/department/faculties/maintenance" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>MAINTENANCE</Link>
                    <Link href="/department/faculties/sweepers" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SWEEPERS</Link>
                    <Link href="/department/faculties/securities" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SECURITIES</Link>
                  </div>
                )}
              </div>

              {/* CAMPUS Accordion */}
              <div className="mobile-drawer-accordion">
                <button className="mobile-drawer-accordion-btn" onClick={() => toggleAccordion("campus")}>
                  CAMPUS <span className="accordion-caret">{activeAccordion === "campus" ? "▲" : "▼"}</span>
                </button>
                {activeAccordion === "campus" && (
                  <div className="mobile-drawer-sub-links">
                    <Link href="/campus/life" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>LIFE AT SRI MUTHUKUMARAN</Link>
                    <Link href="/campus/ragging-policy" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>RAGGING POLICY</Link>
                    <Link href="/campus/salient-features" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SALIENT FEATURES</Link>
                    <Link href="/campus/transport" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>TRANSPORT FACILITY</Link>
                    <Link href="/campus/hostel" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>HOSTEL FACILITIES</Link>
                    <Link href="/campus/library" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>LIBRARY</Link>
                    <Link href="/campus/message" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>CAMPUS MESSAGE</Link>
                  </div>
                )}
              </div>

              {/* ADMISSION Accordion */}
              <div className="mobile-drawer-accordion">
                <button className="mobile-drawer-accordion-btn" onClick={() => toggleAccordion("admission")}>
                  ADMISSION <span className="accordion-caret">{activeAccordion === "admission" ? "▲" : "▼"}</span>
                </button>
                {activeAccordion === "admission" && (
                  <div className="mobile-drawer-sub-links">
                    <Link href="/admission/procedure" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>ADMISSION PROCEDURE</Link>
                    <Link href="/admission/selection" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>SELECTION PROCEDURE</Link>
                    <Link href="/admission/fees-collection" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>UNIVERSITY FEES</Link>
                    <Link href="/admission/form" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>ADMISSION FORM</Link>
                  </div>
                )}
              </div>

              {/* CAREER Accordion */}
              <div className="mobile-drawer-accordion">
                <button className="mobile-drawer-accordion-btn" onClick={() => toggleAccordion("career")}>
                  CAREER <span className="accordion-caret">{activeAccordion === "career" ? "▲" : "▼"}</span>
                </button>
                {activeAccordion === "career" && (
                  <div className="mobile-drawer-sub-links">
                    <Link href="/career/placement" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>CAREER PLACEMENT</Link>
                    <Link href="/career/guidance" className="mobile-drawer-sub-link" onClick={() => setIsMenuOpen(false)}>CAREER GUIDANCE</Link>
                  </div>
                )}
              </div>

              <Link href="/blogs" className="mobile-drawer-main-link" onClick={() => setIsMenuOpen(false)}>BLOGS</Link>
              <Link href="/gallery" className="mobile-drawer-main-link" onClick={() => setIsMenuOpen(false)}>GALLERY</Link>
              <Link href="#placement-achievers" className="mobile-drawer-main-link" onClick={() => setIsMenuOpen(false)}>TRAINING &amp; PLACEMENT</Link>
              <Link href="#about" className="mobile-drawer-main-link" onClick={() => setIsMenuOpen(false)}>COMMITTEES</Link>
              <Link href="#contact" className="mobile-drawer-main-link" onClick={() => setIsMenuOpen(false)}>CONTACT US</Link>
            </div>
            <div className="mobile-drawer-cta-wrap">
              <Link href="#apply" className="mobile-drawer-cta-btn" onClick={() => setIsMenuOpen(false)}>APPLY ONLINE FOR ADMISSIONS</Link>
            </div>
          </div>
        </div>

      </div>

    </header>
  );
}

"use client";

import Image from "next/image";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";

// Reusable SVG Icon components matching Google Material Symbols
const MapIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14.12 3.88 16 5.76M16 11.24l-1.88 1.88M19 19l-4-4M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
    <path d="M9 3v15M15 6v15" />
  </svg>
);

const CallIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const SmartphoneIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);

const MailIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LanguageIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleApplyClick = () => {
    window.location.href = "/admission-form";
  };

  return (
    <footer className="smasc-main-footer">
      <div className="placement-container">
        
        {/* Footer Columns Row */}
        <div className="footer-cols-row">
          
          {/* Column 1: Brand Highlight Box */}
          <div className="footer-brand-box">
            <div className="footer-logo-row">
              <Image
                src="/images/logo/logo.png"
                alt="SMASC Official Logo"
                width={345}
                height={96}
                className="footer-logo-img"
                unoptimized
              />
            </div>
            <p className="footer-brand-desc">
              Sri Muthukumaran Arts and Science College is proudly recognized as one of the best Arts &amp; Science Colleges in Chennai, affiliated to the University of Madras.
            </p>
            
            <div className="social-connect-group">
              <span className="social-label">CONNECT WITH US</span>
              <div className="social-links-row">
                <a href="https://www.facebook.com/smascchennai/" target="_blank" rel="noopener noreferrer" className="social-circle" title="Facebook">
                  <FaFacebookF />
                </a>
                <a href="https://www.instagram.com/smasc_officialinfo/" target="_blank" rel="noopener noreferrer" className="social-circle" title="Instagram">
                  <FaInstagram />
                </a>
                <a href="https://www.youtube.com/@srimuthukumaranartsandscie3285" target="_blank" rel="noopener noreferrer" className="social-circle" title="YouTube">
                  <FaYoutube />
                </a>
                <a href="https://www.linkedin.com/company/sri-muthukumaran-arts-and-sciencecollege/" target="_blank" rel="noopener noreferrer" className="social-circle" title="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href="https://share.google/U1tFsXsrSu2w26Drl" target="_blank" rel="noopener noreferrer" className="social-circle" title="Location">
                  <FaMapMarkerAlt />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: CAMPUS links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">CAMPUS</h4>
            <ul className="footer-links-list">
              <li><a href="#campus">Life@Srimuthukumaran</a></li>
              <li><a href="#about">Ragging Policy</a></li>
              <li><a href="#about">Salient Features</a></li>
              <li><a href="#campus">Transport Facility</a></li>
              <li><a href="#campus">Hostel Facilities</a></li>
              <li><a href="#campus">Library</a></li>
              <li><a href="#about">Campus Message</a></li>
            </ul>
          </div>

          {/* Column 3: ABOUT INFO links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">ABOUT INFO</h4>
            <ul className="footer-links-list">
              <li><a href="/about-trust">About Trust</a></li>
              <li><a href="/about-college">About College</a></li>
              <li><a href="/management-desk">Management Desk</a></li>
            </ul>
          </div>

          {/* Column 4: CONTACT US */}
          <div className="footer-links-col contact-col">
            <h4 className="footer-col-title">CONTACT US</h4>
            <ul className="footer-contact-list">
              
              <li className="contact-item">
                <MapIcon className="icon" />
                <div>
                  <strong>Sri Muthukumaran Arts And Science College</strong>
                  <span>Indira Nagar, Chikkarayapuram, Chennai, Tamil Nadu 600069</span>
                </div>
              </li>
              
              <li className="contact-item">
                <CallIcon className="icon" />
                <span>044-24780769, 044-24780869</span>
              </li>
              
              <li className="contact-item highlight-yellow">
                <SmartphoneIcon className="icon" />
                <span>+91 94446 07869, +91 91449 60769</span>
              </li>
              
              <li className="contact-item">
                <MailIcon className="icon" />
                <div>
                  <span>smasc.edu@gmail.com</span>
                  <span className="sub-email">smasc_admission@smasc.edu.in</span>
                </div>
              </li>
              
              <li className="contact-item font-gold-bold">
                <LanguageIcon className="icon" />
                <a href="https://www.smasc.edu.in" target="_blank" rel="noopener noreferrer">
                  www.smasc.edu.in
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Action Bar */}
        <div className="footer-action-bar">
          <button
            onClick={handleApplyClick}
            className="footer-cta-apply-btn"
          >
            APPLY ONLINE TODAY ➔
          </button>
          
          <div className="back-to-top-group">
            <span className="btt-label">BACK TO TOP</span>
            <button
              onClick={scrollToTop}
              className="btt-btn-circle"
              title="Scroll to top"
              aria-label="Scroll to top of page"
            >
              ↑
            </button>
          </div>
        </div>

      </div>

      {/* Very bottom white copyright bar */}
      <div className="footer-copyright-bar">
        <div className="placement-container flex-btt">
          <p className="copyright-text">
            Copyrights © 2026 Sri Muthukumaran Arts and Science College. All Rights Reserved. Affiliated to University of Madras.
          </p>
          <div className="legal-links">
            <a href="#">Disclaimer</a>
            <a href="#">Terms &amp; Conditions</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import VideoController from "./VideoController";
import Button from "../../ui/Button";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section">
      
      {/* 1. Video Control Button (Client Component) */}
      <VideoController />

      {/* 2. Video Background Container */}
      <div className="hero-video-bg-container">
        <video
          id="hero-video"
          className="hero-video-el"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/videos/vid.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* 3. Cinematic Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* 4. Inner Hero Content Container */}
      <div className="hero-content-container">
        
        {/* Main Content Area */}
        <div className="hero-text-aligner">
          
          <span className="hero-brand-subtitle">
            SRI MUTHUKUMARAN ARTS AND SCIENCE COLLEGE
          </span>
          
          <div className="hero-headlines">
            <span className="hero-lead-title">
              LEARN TODAY.
            </span>
            <h1 className="hero-main-title">
              LEAD<br />
              <span className="text-gradient">TOMORROW</span>
            </h1>
          </div>

          <div className="hero-desc-and-actions">
            <p className="hero-description">
              UG & PG programmes designed to build knowledge, skills, and successful careers.
            </p>
            <div className="hero-buttons-row">
              <Button href="/admission-form" variant="primary" size="lg" id="hero-cta-apply">
                ADMISSIONS OPEN
              </Button>
              <Button href="/contact-us" variant="outline" size="lg">
                VISIT CAMPUS
              </Button>
            </div>
          </div>

        </div>

        {/* 4-Column Category Grid at bottom */}
        <div className="hero-grid-border-top">
          <div className="hero-grid-row">
            
            {/* Left Grid Spacer */}
            <div className="hero-grid-spacer-left"></div>

            {/* Categories Columns Grid */}
            <div className="hero-grid-cols">
              
              {/* Column 1: Undergraduate */}
              <div className="hero-grid-item">
                <div className="hero-grid-marker"></div>
                <h3 className="hero-grid-item-title">
                  Undergraduate
                </h3>
                <p className="hero-grid-item-desc">
                  Three-year degree courses in Arts, Science & Commerce (B.Sc CS, BCA, B.Com, BBA) for high school graduates.
                </p>
              </div>

              {/* Column 2: Shift II Batch */}
              <div className="hero-grid-item">
                <div className="hero-grid-marker"></div>
                <h3 className="hero-grid-item-title">
                  Shift II Batch
                </h3>
                <p className="hero-grid-item-desc">
                  Flexible afternoon classes offering computer science, BCA, and corporate secretaryship programs.
                </p>
              </div>

              {/* Column 3: Postgraduate */}
              <div className="hero-grid-item">
                <div className="hero-grid-marker"></div>
                <h3 className="hero-grid-item-title">
                  Postgraduate
                </h3>
                <p className="hero-grid-item-desc">
                  Advanced master's degree programs for research, careers, and academic growth (M.Com & M.Sc CS).
                </p>
              </div>

              {/* Column 4: Admissions */}
              <div className="hero-grid-item">
                <div className="hero-grid-marker"></div>
                <h3 className="hero-grid-item-title">
                  Admissions
                </h3>
                <p className="hero-grid-item-desc">
                  Applications and enrollment guidance for the 2026–2027 academic session. Secure your seat today.
                </p>
              </div>

            </div>

            {/* Right Grid Spacer */}
            <div className="hero-grid-spacer-right"></div>

          </div>
        </div>

      </div>

    </section>
  );
}

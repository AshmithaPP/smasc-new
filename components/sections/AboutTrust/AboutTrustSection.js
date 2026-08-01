import Image from "next/image";
import "./AboutTrustSection.css";

// SVG Icon components matching Material Symbols
const GroupsIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const LandmarkIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="3" x2="21" y1="22" y2="22" />
    <line x1="6" x2="6" y1="18" y2="11" />
    <line x1="10" x2="10" y1="18" y2="11" />
    <line x1="14" x2="14" y1="18" y2="11" />
    <line x1="18" x2="18" y1="18" y2="11" />
    <polygon points="12 2 20 7 4 7 12 2" />
  </svg>
);

const TargetIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const EyeIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export default function AboutTrustSection() {
  return (
    <section id="about">
      <div className="about-container">
        {/* Header */}
        <div className="about-head">
          <span className="about-eyebrow">Who We Are</span>
          <h2>About The Trust</h2>
          <p className="lead-text">
            A Public Charitable and Educational Trust committed to holistic, value-based learning since 1984.
          </p>
        </div>

        {/* Grid Content */}
        <div className="about-grid">
          {/* Photo Frame with Seal & Mini Card */}
          <div className="about-photo">
            <div className="frame">
              <Image
                src="/images/campus/smart-classes.jpg"
                alt="Sri Muthukumaran Educational Trust Building"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
            <div className="seal">
              <strong>1984</strong>
              <span>Trust Founded</span>
            </div>
            <div className="mini-card">
              <div className="icon-wrap">
                <GroupsIcon width="18" height="18" />
              </div>
              <div>
                <p>Guided by Thiru. A. N. Radha Krishnan</p>
                <span>Sri Muthukumaran Educational Trust</span>
              </div>
            </div>
          </div>

          {/* Feature Rows */}
          <div className="about-features">
            <div className="feature-row">
              <div className="icon-wrap">
                <LandmarkIcon width="24" height="24" />
              </div>
              <div>
                <h3>Public Charitable Trust</h3>
                <p>
                  Sri Muthukumaran Educational Trust was established in 1984 as a Public Charitable and Educational Trust, and founded SMASC in 2001.
                </p>
              </div>
            </div>

            <div className="feature-row highlight">
              <div className="icon-wrap">
                <TargetIcon width="24" height="24" />
              </div>
              <div>
                <h3>Our Mission</h3>
                <p>
                  To impart education of the highest standard through value-based holistic teaching and learning, by integrating traditional and innovative practices.
                </p>
              </div>
            </div>

            <div className="feature-row">
              <div className="icon-wrap">
                <EyeIcon width="24" height="24" />
              </div>
              <div>
                <h3>Visionary Leadership</h3>
                <p>
                  Under the continued guidance of Thiru. A. N. Radha Krishnan, the trust has grown into a network of respected institutions across Chennai.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

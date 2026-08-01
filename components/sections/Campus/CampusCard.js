import Image from "next/image";

// Optimized Inline SVG Icons
const School = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
  </svg>
);

const Tv = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="15" x="2" y="3" rx="2" />
    <path d="M12 18v4M8 22h8" />
  </svg>
);

const BookOpen = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const FlaskConical = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 2v4a2 2 0 0 1-2 2v10a4 4 0 0 0 4 4h0a4 4 0 0 0 4-4V8a2 2 0 0 1-2-2V2zM6 2h12M8.5 15h7" />
  </svg>
);

const Laptop = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 16V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12m-2 4h20M8 20h8" />
  </svg>
);

const Trophy = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34M12 2a5 5 0 0 1 5 5c0 2.5-2 4.5-5 5S7 9.5 7 7a5 5 0 0 1 5-5z" />
  </svg>
);

const Building = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
  </svg>
);

const Bus = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <path d="M9 16h6M8 8h8M6 20v2M18 20v2M6 8h.01M18 8h.01" />
  </svg>
);

const iconMap = {
  School,
  Tv,
  BookOpen,
  FlaskConical,
  Laptop,
  Trophy,
  Building,
  Bus,
};

export default function CampusCard({
  title,
  image,
  isHero = false,
  iconName = "",
  eyebrow = "Campus Life",
  description = "",
  buttonText = "Explore Campus",
  buttonLink = "#contact"
}) {
  const IconComponent = iconName ? iconMap[iconName] : null;

  if (isHero) {
    return (
      <div className="campus-hero-card">
        {/* Background Image using Next.js Image */}
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="campus-hero-card-img"
          priority
        />
        {/* Linear Gradient Overlay */}
        <div className="campus-hero-card-overlay" />

        {/* Content */}
        <div className="campus-hero-card-content">
          <span className="campus-eyebrow">
            {eyebrow}
          </span>
          <h2>{title}</h2>
          {description && (
            <p className="lead-text">
              {description}
            </p>
          )}
          <a href={buttonLink} className="campus-btn-gold">
            {buttonText}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="campus-tile">
      {/* Background Image using Next.js Image */}
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="campus-tile-img"
      />
      {/* Bottom-heavy dark navy gradient overlay */}
      <div className="campus-tile-overlay" />

      {/* Top-Left Icon Mark */}
      <div className="campus-icon-mark">
        {IconComponent && <IconComponent width="16" height="16" />}
      </div>

      {/* Bottom Title */}
      <h4>{title}</h4>
    </div>
  );
}

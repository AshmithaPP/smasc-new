import Image from "next/image";
import Link from "next/link";

/**
 * CourseCard — Server Component.
 *
 * Props:
 *   course  { id, title, image, level, href }
 *
 * Visual: full-bleed background image with gradient overlay,
 * glass-morphism icon pill top-left, degree tag top-right,
 * title bottom-left, gold arrow button bottom-right.
 * Hover: image scales 1.08x, arrow rotates 45°.
 *
 * Matches design3 .course-card exactly.
 */
export default function CourseCard({ course }) {
  const { id, title, image, level, href = "#" } = course;

  return (
    <Link 
      href={href} 
      className="course-card block" 
      id={`course-${id}`}
      style={{ textDecoration: "none" }}
    >
      {/* Background image via next/image — lazy loaded, WebP-optimised */}
      <Image
        src={image}
        alt={`${title} — SMASC`}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        className="course-card-img"
      />

      {/* Dark gradient overlay — defined in CSS as ::after pseudo */}
      <div className="course-card-overlay" aria-hidden="true" />

      {/* Degree badge — top-right */}
      <span className="course-degree-tag">{level}</span>

      {/* Title — bottom-left */}
      <h4 className="course-card-title">{title}</h4>

      {/* Arrow CTA — bottom-right */}
      <div
        className="course-corner-btn"
        aria-label={`Learn more about ${title}`}
      >
        {/* Arrow outward SVG — no external icon lib needed */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          width="16"
          height="16"
          aria-hidden="true"
        >
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </div>
    </Link>
  );
}

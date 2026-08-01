import "./AnnouncementBar.css";

/**
 * AnnouncementBar — Reusable scrolling ticker for notices,
 * admissions updates, holidays, and alerts.
 *
 * Pass an array of `items` strings as props.
 * Defaults to the design3 reference announcements.
 *
 * Server Component — animation is CSS-only (no JS required).
 */

const DEFAULT_ITEMS = [
  "New Courses Launched: B.Sc Artificial Intelligence & B.Sc Visual Communication",
  "Admissions Open for Academic Year 2026–2027 — Limited Seats Available",
  "Lateral Entry: Direct 2nd Year Admission for Diploma Students in BCA & B.Com",
  "Hiring: Assistant Professors — Computer Science, CS with AI, Visual Communication",
];

export default function AnnouncementBar({ items = DEFAULT_ITEMS }) {
  // Duplicate items so the CSS infinite scroll looks seamless
  const track = [...items, ...items];

  return (
    <div className="announcement-bar" role="marquee" aria-label="Announcements">
      {/* Label pill */}
      <span className="announcement-tag" aria-hidden="true">
        {/* Megaphone icon — inline SVG, no extra library needed */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="announcement-icon"
          aria-hidden="true"
        >
          <path d="M3 11l19-9-9 19-2-8-8-2z" />
        </svg>
        Announcements
      </span>

      {/* Scrolling viewport */}
      <div className="announcement-viewport">
        <div className="announcement-track">
          {track.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

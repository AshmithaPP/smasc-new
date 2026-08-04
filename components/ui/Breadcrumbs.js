import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";

/**
 * Reusable Breadcrumbs component.
 * 
 * Props:
 *  - items: Array of { label: string, href?: string }
 *  - className: Optional extra classes
 */
export default function Breadcrumbs({ items, className = "" }) {
  if (!items || items.length === 0) return null;

  return (
    <nav 
      aria-label="Breadcrumb"
      className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${className}`}
      style={{ fontFamily: "var(--font-ui)" }}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div key={idx} className="flex items-center gap-2 flex-wrap">
            {item.href && !isLast ? (
              <Link 
                href={item.href} 
                className="hover:text-amber-400 transition-colors duration-200"
                style={{ color: "var(--color-gold)", textDecoration: "none" }}
              >
                {item.label}
              </Link>
            ) : (
              <span style={{ color: "rgba(255, 255, 255, 0.6)" }}>{item.label}</span>
            )}
            {!isLast && (
              <FaChevronRight 
                style={{ color: "rgba(255, 255, 255, 0.4)", fontSize: "9px" }} 
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}

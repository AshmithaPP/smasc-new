import "./StatsBar.css";
import StatsCounter from "./StatsCounter";

/**
 * StatsBar — Server Component shell.
 *
 * Renders the section wrapper + pulls in StatsCounter (Client Component)
 * which handles the IntersectionObserver count-up animation.
 *
 * Keeping the outer <section> as a Server Component means zero extra
 * JS is shipped to the browser just for layout / semantics.
 */
export default function StatsBar() {
  return (
    <section className="stats-deck-section" aria-label="College statistics">
      <div className="stats-container">
        <StatsCounter />
      </div>
    </section>
  );
}

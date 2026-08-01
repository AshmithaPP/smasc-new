import { courses, departments } from "../../../data/courses";
import ShiftTabs from "./ShiftTabs";
import "./CoursesSection.css";

/**
 * CoursesSection — Server Component.
 *
 * Renders the main container, heading structure (with eyebrow, title, and lead-text),
 * and delegates the interactive Shift I / Shift II tabs + grid to ShiftTabs.
 * Renders the Department Band at the bottom.
 *
 * CSS is loaded locally inside CoursesSection.css.
 */
export default function CoursesSection() {
  // Filter courses by shift
  const shiftOneCourses = courses.filter(
    (course) => course.shift === "Shift I" || course.shift === "Both"
  );
  const shiftTwoCourses = courses.filter(
    (course) => course.shift === "Shift II" || course.shift === "Both"
  );

  return (
    <section id="courses" className="courses-section" aria-labelledby="courses-title">
      <div className="courses-container">
        
        {/* Header Area */}
        <div className="courses-section-head">
          <div className="courses-head-info">
            <span className="courses-eyebrow">Programs Offered</span>
            <h2 id="courses-title" className="courses-main-title">
              Our Courses
            </h2>
            <p className="courses-lead-text">
              Undergraduate and postgraduate programs across Shift I and Shift II, designed to build career-ready graduates.
            </p>
          </div>
        </div>

        {/* Dynamic Shift Tabs (Hydrated Client Side) */}
        <ShiftTabs shiftOne={shiftOneCourses} shiftTwo={shiftTwoCourses} />

        {/* Departments Band */}
        <div className="courses-dept-band">
          <span className="courses-dept-lbl">Departments</span>
          <div className="courses-dept-chips" role="list">
            {departments.map((dept, idx) => (
              <span key={idx} className="courses-dept-chip" role="listitem">
                {dept}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

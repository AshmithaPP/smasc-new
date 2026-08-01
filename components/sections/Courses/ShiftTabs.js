"use client";

import { useState } from "react";
import CourseCard from "./CourseCard";

/**
 * ShiftTabs — Client Component.
 *
 * Renders the Shift I / Shift II tab buttons on the RIGHT
 * (via grid-area: tabs) and the course card grid BELOW
 * (via grid-area: grid) — both as direct children of
 * .courses-container (CSS Grid).
 *
 * Uses React.Fragment so no wrapper div breaks the grid areas.
 */
export default function ShiftTabs({ shiftOne, shiftTwo }) {
  const [activeShift, setActiveShift] = useState(1);

  const activeCourses = activeShift === 1 ? shiftOne : shiftTwo;

  return (
    <>
      {/* Tab buttons — aligns to grid-area: tabs (right side) */}
      <div className="courses-tabs" role="tablist" aria-label="Course shifts">
        <button
          id="tab-shift-1"
          role="tab"
          aria-selected={activeShift === 1}
          aria-controls="panel-shift-1"
          className={`courses-tab-btn${activeShift === 1 ? " active" : ""}`}
          onClick={() => setActiveShift(1)}
        >
          Shift I
        </button>
        <button
          id="tab-shift-2"
          role="tab"
          aria-selected={activeShift === 2}
          aria-controls="panel-shift-2"
          className={`courses-tab-btn${activeShift === 2 ? " active" : ""}`}
          onClick={() => setActiveShift(2)}
        >
          Shift II
        </button>
      </div>

      {/* Course Grid — aligns to grid-area: grid (full width row below) */}
      <div
        id={`panel-shift-${activeShift}`}
        role="tabpanel"
        aria-labelledby={`tab-shift-${activeShift}`}
        className="course-grid"
      >
        {activeCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </>
  );
}

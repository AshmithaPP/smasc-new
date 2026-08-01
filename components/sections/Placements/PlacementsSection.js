"use client";
import "./PlacementsSection.css";

import { useState } from "react";
import RecruiterCard from "./RecruiterCard";

const recruitersPage1 = [
  { id: 1, name: "QSpiders", type: "qspiders" },
  { id: 2, name: "Hexaware", type: "hexaware" },
  { id: 3, name: "Calibehr", type: "calibehr" },
  { id: 4, name: "Narayan Bhargava Group", type: "narayan" },
  { id: 5, name: "Sutherland", type: "sutherland" },
  { id: 6, name: "Thryve Digital", type: "thryve" }
];

const recruitersPage2 = [
  { id: 7, name: "Schneider Electric", type: "schneider" },
  { id: 8, name: "Capgemini", type: "capgemini" },
  { id: 9, name: "Piramal Finance", type: "piramal" },
  { id: 10, name: "Sureti Insurance", type: "sureti" },
  { id: 11, name: "Omega Healthcare", type: "omega" },
  { id: 12, name: "Elite Estate", type: "elite" }
];

export default function PlacementsSection() {
  const [page, setPage] = useState(1);

  const handleTogglePage = () => {
    setPage((prevPage) => (prevPage === 1 ? 2 : 1));
  };

  const handleApplyClick = () => {
    alert(
      "Sri Muthukumaran Arts & Science College - Placements & Training Admissions will open soon!"
    );
  };

  const currentRecruiters = page === 1 ? recruitersPage1 : recruitersPage2;

  return (
    <section id="placement" className="placement-section">
      <div className="placement-container">
        
        {/* Centered Section Title */}
        <h2 className="placement-main-title">
          Excellent Placements at the Best Arts and Science College in Chennai
        </h2>

        <div className="placement-grid">
          
          {/* Left Side: Recruiter Logos Grid */}
          <div className="recruiters-column">
            <div className="recruiters-header">
              <div className="recruiters-title-group">
                <h3 className="recruiters-title">
                  Our Recruiters
                </h3>
                <button
                  onClick={handleTogglePage}
                  className="arrow-circle"
                  title="Toggle Recruiters Page"
                >
                  ➔
                </button>
              </div>
              <span className="page-indicator">
                Page {page} of 2
              </span>
            </div>

            {/* Recruiters Grid */}
            <div className="recruiters-grid">
              {currentRecruiters.map((recruiter) => (
                <RecruiterCard key={recruiter.id} recruiter={recruiter} />
              ))}
            </div>
          </div>

          {/* Right Side: Placement Objectives Card */}
          <div className="placement-card">
            <div>
              <span className="card-eyebrow">
                Placement Cell Objectives
              </span>
              <h3 className="card-title">
                Beyond SMASC — Career Preparedness
              </h3>
              <p className="card-desc">
                The Placement Cell at Sri Muthukumaran Arts and Science College ensures
                outstanding career opportunities for students. Recognized as one of the best Arts &
                Science colleges in Chennai, we have achieved up to 87% placement records, with
                salary packages up to 25 LPA, and partnerships with 50+ reputed companies.
              </p>
            </div>
            <div className="card-footer">
              <span className="footer-note">
                100% Campus Interview Support
              </span>
              <button
                id="placement-apply-btn"
                onClick={handleApplyClick}
                className="apply-now-btn"
              >
                Apply Now →
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

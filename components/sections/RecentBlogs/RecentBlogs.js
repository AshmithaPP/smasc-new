"use client";

import Image from "next/image";
import "./RecentBlogs.css";

const blogsData = [
  {
    id: 1,
    bannerTitle: "WHICH ARTS COLLEGE IS BEST IN CHENNAI? TOP COLLEGE GUIDE 2026",
    category: "LATEST NEWS & CAMPUS GUIDE",
    date: "March 12, 2026",
    title: "WHICH ARTS COLLEGE IS BEST IN CHENNAI? (2026 STUDENT GUIDE)",
    excerpt: "Selecting the right Arts & Science College in Chennai is crucial for career success. Discover why Sri Muthukumaran Arts and Science College (SMASC) stands out for academic excellence, NAAC standards...",
    readTime: "5 min read"
  },
  {
    id: 2,
    bannerTitle: "COMPLETE LIST OF ARTS AND SCIENCE COLLEGES IN CHENNAI (2026 UPDATED GUIDE)",
    category: "EDUCATIONAL INSIGHTS",
    date: "February 28, 2026",
    title: "COMPLETE LIST OF ARTS AND SCIENCE COLLEGES IN CHENNAI",
    excerpt: "A comprehensive guide comparing top Arts and Science Colleges across Chennai, covering Madras University affiliation, course specialization, fee structure, and campus amenities.",
    readTime: "7 min read"
  },
  {
    id: 3,
    bannerTitle: "TOP 10 BEST B.COM COLLEGES IN CHENNAI (2026 REGISTRATION, FEES & PLACEMENT GUIDE)",
    category: "COMMERCE & CAREER GUIDE",
    date: "January 20, 2026",
    title: "TOP 10 BEST B.COM COLLEGES IN CHENNAI",
    excerpt: "Explore the top B.Com programs in Chennai. Learn how SMASC's Department of Commerce prepares students for CA, CS, Corporate Accounting, and Banking careers.",
    readTime: "6 min read"
  }
];

export default function RecentBlogs() {
  const handleReadBlog = () => {
    alert("Full blog will be available shortly!");
  };

  return (
    <section id="blogs" className="blogs-section" aria-label="Recent Blogs">
      <div className="placement-container">
        
        {/* Section Header */}
        <div className="blogs-header">
          <span className="eyebrow-capsule">
            <span className="star-icon">✦</span> KNOWLEDGE HUB &amp; ART BLOGS
          </span>
          <h2 className="blogs-main-title">
            RECENT BLOGS
          </h2>
        </div>

        {/* Blogs Cards Grid */}
        <div className="blogs-grid">
          {blogsData.map((blog) => (
            <article key={blog.id} className="blog-card">
              
              {/* Card Banner Box */}
              <div className="blog-banner-box">
                <Image
                  src="/images/logo/smasc-logo-crest.png"
                  alt="SMASC Crest Logo"
                  width={263}
                  height={48}
                  className="blog-crest-logo"
                  unoptimized
                  priority={blog.id === 1}
                />
                <h3 className="blog-banner-title">
                  {blog.bannerTitle}
                </h3>
                <span className="blog-url">
                  www.smasc.edu.in
                </span>
              </div>

              {/* Card Body */}
              <div className="blog-body">
                <div className="blog-meta">
                  <span className="blog-category">
                    {blog.category}
                  </span>
                  <span className="blog-date">
                    {blog.date}
                  </span>
                </div>
                <h4 className="blog-title">
                  {blog.title}
                </h4>
                <p className="blog-excerpt">
                  {blog.excerpt}
                </p>
              </div>

              {/* Card Footer */}
              <div className="blog-footer">
                <span className="blog-readtime">
                  {blog.readTime}
                </span>
                <button
                  onClick={handleReadBlog}
                  className="blog-read-btn"
                >
                  READ FULL BLOG ➔
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { FaSearch, FaTimes, FaBookOpen, FaCalendarAlt, FaClock } from "react-icons/fa";

export default function BlogsView({ blogs }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Pagination Config (3 blogs per page to demonstrate 4 pages)
  const itemsPerPage = 3;

  // Categories list
  const categories = ["All", "Admissions", "Commerce", "Science & Humanities"];

  // Filter & Search Logic
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || blog.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* ══ FILTERS & SEARCH ROW ══ */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-6 mb-12 bg-white border border-slate-200/80 p-6 rounded-[28px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
        
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setCurrentPage(1);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#001c45] text-[#f6d12e] border-[#f6d12e] shadow-md shadow-[#001c45]/15 scale-[1.03]"
                  : "bg-white text-[#001c45] border-[#001c45]/20 hover:bg-[#001c45]/5 hover:border-[#001c45]/45"
              }`}
              style={{ fontFamily: "var(--font-ui)" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar Input */}
        <div className="relative min-w-[280px]">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-slate-50 border border-slate-200 rounded-full py-2.5 pl-11 pr-5 text-sm outline-none focus:border-[#001c45] focus:bg-white transition-all duration-300"
          />
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
        </div>

      </div>

      {/* ══ BLOGS LISTING ══ */}
      {currentBlogs.length > 0 ? (
        <div className="space-y-8">
          {currentBlogs.map((blog) => (
            <article 
              key={blog.id}
              className="bg-white border border-slate-200/80 rounded-[32px] overflow-hidden shadow-[0_4px_25px_rgba(0,28,69,0.02)] hover:shadow-[0_15px_35px_rgba(0,28,69,0.06)] hover:border-[#001c45]/15 transition-all duration-350 flex flex-col lg:flex-row group"
            >
              {/* Card Image Cover */}
              <div className="relative w-full lg:w-[40%] aspect-[16/10] lg:aspect-auto min-h-[220px] overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                />
                
                {/* Float Category Tag */}
                <div className="absolute top-5 left-5 bg-[#001c45]/90 border border-slate-700/30 text-[#f6d12e] text-[10px] font-extrabold tracking-widest uppercase px-3.5 py-1.5 rounded-full z-20 shadow-md">
                  {blog.category}
                </div>
              </div>

              {/* Card Text Content */}
              <div className="p-6 md:p-8 lg:p-10 flex-1 flex flex-col justify-between">
                <div>
                  {/* Article Meta */}
                  <div className="flex flex-wrap items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">
                    <span className="flex items-center gap-1.5">
                      <FaCalendarAlt className="text-slate-400" /> {blog.date}
                    </span>
                    <span className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                    <span className="flex items-center gap-1.5">
                      <FaClock className="text-slate-400" /> {blog.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 
                    className="text-xl md:text-2xl font-extrabold text-[#001c45] mb-3 uppercase tracking-wide leading-tight group-hover:text-[#f6d12e] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-collegiate)" }}
                  >
                    {blog.title}
                  </h3>

                  {/* Snippet */}
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Click Here CTA button */}
                <div>
                  <button
                    onClick={() => setSelectedBlog(blog)}
                    className="inline-flex items-center justify-center bg-[#f6d12e] text-[#001c45] font-extrabold text-xs uppercase tracking-widest px-6 py-3 rounded-full hover:bg-[#001c45] hover:text-white hover:shadow-lg transition-all duration-300"
                    style={{ fontFamily: "var(--font-ui)" }}
                  >
                    Click Here
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Empty Search View */
        <div className="text-center py-16 bg-white border border-slate-200 rounded-[32px]">
          <p className="text-slate-400 text-base font-bold">No articles match your search or filter.</p>
        </div>
      )}

      {/* ══ PAGINATION CONTROLS ══ */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2.5 mt-16">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-full border border-[#001c45]/20 text-xs font-extrabold uppercase tracking-wider bg-white text-[#001c45] hover:bg-[#001c45]/5 disabled:opacity-40 disabled:pointer-events-none transition-all duration-300"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            Previous
          </button>

          {/* Numbers Page links */}
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => handlePageChange(idx + 1)}
              className={`w-9 h-9 rounded-full text-xs font-extrabold flex items-center justify-center transition-all duration-300 ${
                currentPage === idx + 1
                  ? "bg-[#001c45] text-[#f6d12e] border border-[#f6d12e]/40 shadow-md shadow-[#001c45]/15"
                  : "bg-white border border-[#001c45]/20 text-[#001c45] hover:bg-[#001c45]/5"
              }`}
            >
              {idx + 1}
            </button>
          ))}

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-full border border-[#001c45]/20 text-xs font-extrabold uppercase tracking-wider bg-white text-[#001c45] hover:bg-[#001c45]/5 disabled:opacity-40 disabled:pointer-events-none transition-all duration-300"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            Next
          </button>
        </div>
      )}

      {/* ══ ARTICLE READING MODAL ══ */}
      {selectedBlog && (
        <div className="fixed inset-0 bg-[#000e23]/96 backdrop-blur-md z-[9999] flex items-center justify-center p-4">
          
          {/* Close click triggers */}
          <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedBlog(null)} />

          {/* Modal Card content */}
          <div className="relative w-full max-w-[800px] max-h-[85vh] bg-white rounded-[32px] overflow-hidden shadow-2xl flex flex-col z-20">
            
            {/* Header Image */}
            <div className="relative h-[220px] md:h-[280px] shrink-0">
              <Image
                src={selectedBlog.image}
                alt={selectedBlog.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20" />
              
              {/* Close Button overlay */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-5 right-5 w-10 h-10 bg-black/40 hover:bg-[#f6d12e] text-white hover:text-[#001c45] rounded-full flex items-center justify-center backdrop-blur-sm transition-colors duration-300"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            {/* Content Scrolling Pane */}
            <div className="p-6 md:p-10 overflow-y-auto space-y-6 flex-1">
              
              {/* Meta */}
              <div className="flex items-center gap-3">
                <span className="bg-[#001c45]/5 text-[#001c45] border border-[#001c45]/15 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
                  {selectedBlog.category}
                </span>
                <span className="text-slate-400 text-xs font-bold">{selectedBlog.date}</span>
              </div>

              {/* Title */}
              <h2 
                className="text-2xl md:text-3xl font-extrabold text-[#001c45] leading-snug uppercase tracking-wide"
                style={{ fontFamily: "var(--font-collegiate)" }}
              >
                {selectedBlog.title}
              </h2>

              {/* Excerpt Divider */}
              <p className="text-slate-800 text-sm md:text-base font-semibold border-l-4 border-[#f6d12e] pl-4 italic">
                {selectedBlog.excerpt}
              </p>

              {/* Body Content */}
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4">
                <p>
                  Sri Muthukumaran Arts and Science College (SMASC) is committed to providing comprehensive guides and admission pathways for students in Chennai. This complete handbook is designed to walk prospective candidates, students, and parents through the key choices for academic year 2026.
                </p>
                <p>
                  As one of Chennai's premier educational hubs, our institution offers state-of-the-art laboratory infrastructure, specialized libraries, dedicated training & placement placement cells, and supportive environment focused on holistic learning.
                </p>
                <p>
                  Whether you are planning to pursue specialized commerce streams (B.Com / BBA), science programs, or humanities courses, maintaining regular assessment compliance, rules adherence, and utilizing student counseling resources guarantees a successful pathway to careers and placement opportunities.
                </p>
              </div>

            </div>

            {/* Footer buttons */}
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3 shrink-0 bg-slate-50/50">
              <button
                onClick={() => setSelectedBlog(null)}
                className="px-6 py-2.5 bg-[#001c45] hover:bg-[#001c45]/90 text-[#f6d12e] border border-[#f6d12e]/30 text-xs font-extrabold uppercase tracking-wider rounded-full transition-all duration-300"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Close Reader
              </button>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand, FaArrowLeft, FaImages } from "react-icons/fa";

export default function GalleryView({ albums }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Filter Categories
  const categories = ["All", "Celebrations", "Academic", "Sports", "Activities"];

  // Filter albums based on category
  const filteredAlbums = activeFilter === "All" 
    ? albums 
    : albums.filter((album) => album.category === activeFilter);

  // Handle Album Click (with smooth transition)
  const handleAlbumClick = (album) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setSelectedAlbum(album);
      setIsTransitioning(false);
    }, 250);
  };

  // Back to Albums (with smooth transition)
  const handleBackToAlbums = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setSelectedAlbum(null);
      setSelectedPhotoIdx(null);
      setIsTransitioning(false);
    }, 250);
  };

  // Lightbox navigation
  const showNext = useCallback(() => {
    if (selectedPhotoIdx === null || !selectedAlbum) return;
    setSelectedPhotoIdx((prev) => (prev === selectedAlbum.photos.length - 1 ? 0 : prev + 1));
  }, [selectedPhotoIdx, selectedAlbum]);

  const showPrev = useCallback(() => {
    if (selectedPhotoIdx === null || !selectedAlbum) return;
    setSelectedPhotoIdx((prev) => (prev === 0 ? selectedAlbum.photos.length - 1 : prev - 1));
  }, [selectedPhotoIdx, selectedAlbum]);

  const closeLightbox = useCallback(() => {
    setSelectedPhotoIdx(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedPhotoIdx === null) return;
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIdx, showNext, showPrev, closeLightbox]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (selectedPhotoIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedPhotoIdx]);

  return (
    <div className={`transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
      
      {/* ══ LAYER 1: ALBUMS LIST VIEW ══ */}
      {!selectedAlbum ? (
        <div>
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border transition-all duration-300 ${
                  activeFilter === cat
                    ? "bg-[#001c45] text-[#f6d12e] border-[#f6d12e] shadow-md shadow-[#001c45]/15 scale-[1.03]"
                    : "bg-white text-[#001c45] border-[#001c45]/20 hover:bg-[#001c45]/5 hover:border-[#001c45]/45"
                }`}
                style={{ fontFamily: "var(--font-ui)" }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Staggered Albums Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAlbums.map((album, idx) => (
              <div
                key={idx}
                onClick={() => handleAlbumClick(album)}
                className="relative aspect-[4/3] rounded-[32px] overflow-hidden group cursor-pointer shadow-[0_4px_30px_rgba(0,28,69,0.03)] border border-slate-200/80 bg-white hover:border-[#f6d12e]/30 hover:shadow-[0_15px_35px_rgba(0,28,69,0.1)] transition-all duration-350"
              >
                {/* Cover Image */}
                <Image
                  src={album.cover}
                  alt={album.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#000e23] via-[#000e23]/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300 z-10" />

                {/* Multi-Photo Stack Effect Icon */}
                <div className="absolute top-5 right-5 bg-[#001c45]/90 border border-slate-700/30 text-[#f6d12e] px-3.5 py-2 rounded-full flex items-center gap-2 shadow-md z-20 transition-all duration-300">
                  <FaImages className="text-xs" />
                  <span className="text-[10px] font-extrabold tracking-wider uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                    {album.photos.length} Photos
                  </span>
                </div>

                {/* Info Text Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-8 z-20 transform translate-y-1.5 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[#f6d12e] text-[10px] font-extrabold tracking-widest uppercase block mb-2" style={{ fontFamily: "var(--font-ui)" }}>
                    {album.category} Album
                  </span>
                  <h3 
                    className="text-white text-base md:text-lg font-extrabold tracking-wide uppercase leading-snug group-hover:text-[#f6d12e] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-collegiate)" }}
                  >
                    {album.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        
        /* ══ LAYER 2: ALBUM DETAIL PHOTOS VIEW ══ */
        <div>
          {/* Sub-header Controls */}
          <div className="mb-12 pb-6 border-b border-slate-200">
            <button
              onClick={handleBackToAlbums}
              className="flex items-center gap-2 text-slate-500 hover:text-[#001c45] font-bold text-xs uppercase tracking-wider mb-3 transition-colors duration-300"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              <FaArrowLeft /> Back to Albums
            </button>
            <h2 
              className="text-3xl font-extrabold text-[#001c45] tracking-tight uppercase"
              style={{ fontFamily: "var(--font-collegiate)" }}
            >
              {selectedAlbum.title}
            </h2>
          </div>

          {/* Sub-grid of thumbnails */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {selectedAlbum.photos.map((photo, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPhotoIdx(idx)}
                className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/60 shadow-sm bg-white hover:border-[#f6d12e]/30 hover:shadow-md transition-all duration-300"
              >
                <Image
                  src={photo}
                  alt={`${selectedAlbum.title} Photo ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Thin overlay on hover */}
                <div className="absolute inset-0 bg-[#001c45]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-[#f6d12e] text-[#001c45] p-3 rounded-full scale-75 group-hover:scale-100 transition-transform duration-300 shadow-md">
                    <FaExpand className="text-xs" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ LIGHTBOX MODAL (Swipes photos inside active album) ══ */}
      {selectedPhotoIdx !== null && selectedAlbum && (
        <div className="fixed inset-0 bg-[#000e23]/96 backdrop-blur-md z-[9999] flex items-center justify-center p-4">
          
          {/* Close click area */}
          <div className="absolute inset-0 cursor-zoom-out" onClick={closeLightbox} />

          {/* Close button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-[#001c45] border border-white/20 text-[#f6d12e] rounded-full flex items-center justify-center hover:bg-[#f6d12e] hover:text-[#001c45] hover:border-transparent transition-all duration-300 z-50 cursor-pointer shadow-xl"
            title="Close Lightbox (Esc)"
          >
            <FaTimes className="text-sm" />
          </button>

          {/* Left Navigation Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 md:left-8 w-12 h-12 bg-[#001c45] border border-white/20 text-[#f6d12e] rounded-full flex items-center justify-center hover:bg-[#f6d12e] hover:text-[#001c45] hover:border-transparent transition-all duration-300 z-50 cursor-pointer shadow-xl"
            title="Previous (Left Arrow)"
          >
            <FaChevronLeft className="text-sm" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 md:right-8 w-12 h-12 bg-[#001c45] border border-white/20 text-[#f6d12e] rounded-full flex items-center justify-center hover:bg-[#f6d12e] hover:text-[#001c45] hover:border-transparent transition-all duration-300 z-50 cursor-pointer shadow-xl"
            title="Next (Right Arrow)"
          >
            <FaChevronRight className="text-sm" />
          </button>

          {/* Main Photo Visual */}
          <div className="relative w-full max-w-[90vw] max-h-[75vh] md:max-w-[80vw] md:max-h-[80vh] aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.6)] z-20">
            <Image
              src={selectedAlbum.photos[selectedPhotoIdx]}
              alt={`${selectedAlbum.title} full view`}
              fill
              priority
              sizes="85vw"
              className="object-cover select-none"
            />
          </div>

          {/* Info pill status indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#001c45]/90 border border-slate-700/40 backdrop-blur-md px-6 py-3 rounded-full text-center z-50 shadow-xl min-w-[280px] max-w-[90vw]">
            <span className="text-[#f6d12e] text-[10px] font-extrabold uppercase tracking-widest block mb-0.5" style={{ fontFamily: "var(--font-ui)" }}>
              Photo {selectedPhotoIdx + 1} of {selectedAlbum.photos.length}
            </span>
            <p 
              className="text-white text-xs md:text-sm font-extrabold uppercase tracking-wide truncate max-w-[320px]"
              style={{ fontFamily: "var(--font-collegiate)" }}
            >
              {selectedAlbum.title}
            </p>
          </div>

        </div>
      )}
    </div>
  );
}

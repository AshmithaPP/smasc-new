"use client";

import { FaPhoneAlt, FaEnvelope, FaQuestion, FaWhatsapp, FaGlobe } from "react-icons/fa";

/**
 * A floating, sticky contact sidebar on the right side of the screen.
 * Icons match the classic colored circle badges layout from the user's attachment.
 */
export default function StickyContactBar() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col bg-[#001c45] border border-slate-700/40 border-r-0 rounded-l-2xl shadow-[0_15px_50px_rgba(0,0,0,0.3)] p-1.5 gap-2">
      
      {/* 1. Phone / Call */}
      <a 
        href="tel:+919444607869" 
        className="group relative w-10 h-10 flex items-center justify-center"
        title="Call Us"
      >
        <div className="w-9 h-9 rounded-full bg-[#005a9c] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
          <FaPhoneAlt className="text-xs" />
        </div>
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-[#001c45] border border-white/10 text-white text-[10px] font-black uppercase tracking-wider rounded-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-md" style={{ fontFamily: "var(--font-montserrat)" }}>
          Call Us
        </span>
      </a>

      {/* 2. Envelope / Email */}
      <a 
        href="mailto:smasc.edu@gmail.com" 
        className="group relative w-10 h-10 flex items-center justify-center"
        title="Email Us"
      >
        <div className="w-9 h-9 rounded-full bg-[#c22020] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
          <FaEnvelope className="text-xs" />
        </div>
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-[#001c45] border border-white/10 text-white text-[10px] font-black uppercase tracking-wider rounded-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-md" style={{ fontFamily: "var(--font-montserrat)" }}>
          Email Us
        </span>
      </a>

      {/* 3. Enquiry / Admission Form */}
      <a 
        href="/admission-form" 
        className="group relative w-10 h-10 flex items-center justify-center"
        title="Admission Form"
      >
        <div className="w-9 h-9 rounded-full bg-[#a87300] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
          <FaQuestion className="text-xs" />
        </div>
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-[#001c45] border border-white/10 text-white text-[10px] font-black uppercase tracking-wider rounded-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-md" style={{ fontFamily: "var(--font-montserrat)" }}>
          Admission Form
        </span>
      </a>

      {/* 4. WhatsApp Chat */}
      <a 
        href="https://wa.me/919444607869" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group relative w-10 h-10 flex items-center justify-center"
        title="WhatsApp Chat"
      >
        <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
          <FaWhatsapp className="text-sm" />
        </div>
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-[#001c45] border border-white/10 text-white text-[10px] font-black uppercase tracking-wider rounded-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-md" style={{ fontFamily: "var(--font-montserrat)" }}>
          WhatsApp Chat
        </span>
      </a>

      {/* 5. Contact Us / Map */}
      <a 
        href="/contact-us" 
        className="group relative w-10 h-10 flex items-center justify-center"
        title="Visit Campus"
      >
        <div className="w-9 h-9 rounded-full bg-[#007cbc] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
          <FaGlobe className="text-xs" />
        </div>
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-[#001c45] border border-white/10 text-white text-[10px] font-black uppercase tracking-wider rounded-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap shadow-md" style={{ fontFamily: "var(--font-montserrat)" }}>
          Visit Campus
        </span>
      </a>

    </div>
  );
}

"use client";

import { useState } from "react";

/**
 * Pixel-Perfect EnrollmentShortForm component matching the mockup exactly.
 */
export default function EnrollmentShortForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "BA English",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-t-[36px] rounded-br-[36px] rounded-bl-[100px] shadow-[0_25px_60px_rgba(0,0,0,0.15)] overflow-hidden w-full max-w-[460px] mx-auto border border-slate-100 flex flex-col items-center justify-center p-10 text-center min-h-[480px]">
        <div className="w-16 h-16 bg-gold/15 text-gold rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-primary text-xl font-bold uppercase mb-3" style={{ fontFamily: "var(--font-collegiate)" }}>
          Success!
        </h3>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-8 max-w-[300px]" style={{ fontFamily: "var(--font-sans)" }}>
          Thank you, <strong>{formData.name}</strong>. Your enrollment enquiry has been successfully logged.
        </p>
        <button 
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", course: "BA English", message: "" });
          }}
          className="px-8 py-3.5 bg-gold hover:bg-primary text-primary hover:text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[460px] mx-auto flex flex-col bg-transparent relative">
      {/* 1. Asymmetric Curved Gold Header block */}
      <div 
        className="bg-gold text-primary p-8 pb-10 rounded-t-[36px] rounded-br-[56px] space-y-1.5 relative z-10 shadow-[0_4px_25px_rgba(246,209,46,0.12)]"
        style={{ textShadow: "0 1px 2px rgba(0,0,0,0.05)" }}
      >
        <h3 className="text-white text-xl md:text-2xl font-black tracking-wide" style={{ fontFamily: "var(--font-collegiate)" }}>
          Start Your Enrollment
        </h3>
        <p className="text-white/80 text-[11px] md:text-xs font-semibold" style={{ fontFamily: "var(--font-sans)" }}>
          We are variations of passages the have suffered.
        </p>
      </div>

      {/* 2. White Card Body - fine-tuned padding & rounding to prevent clipping */}
      <form 
        onSubmit={handleSubmit} 
        className="bg-white px-8 pt-10 pb-14 rounded-b-[36px] rounded-bl-[100px] rounded-tr-[48px] -mt-5 relative z-0 flex flex-col gap-4 shadow-[0_25px_60px_rgba(0,0,0,0.15)] border border-slate-100/50"
      >
        <input
          type="text"
          required
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-gold/30 focus:bg-white rounded-2xl text-slate-800 text-xs md:text-sm font-semibold outline-none transition-all duration-250 placeholder-slate-400"
          style={{ fontFamily: "var(--font-sans)" }}
        />

        <input
          type="email"
          required
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-gold/30 focus:bg-white rounded-2xl text-slate-800 text-xs md:text-sm font-semibold outline-none transition-all duration-250 placeholder-slate-400"
          style={{ fontFamily: "var(--font-sans)" }}
        />

        <div className="relative">
          <select
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-gold/30 focus:bg-white rounded-2xl text-slate-800 text-xs md:text-sm font-semibold outline-none transition-all duration-250 appearance-none cursor-pointer placeholder-slate-400"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            <option value="BA English">BA English</option>
            <option value="BA Tamil Literature">BA Tamil Literature</option>
            <option value="B.Com">B.Com General</option>
            <option value="B.Sc Computer Science">B.Sc Computer Science</option>
          </select>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </div>
        </div>

        <textarea
          required
          placeholder="Type Message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-6 py-4 bg-slate-50 border border-transparent focus:border-gold/30 focus:bg-white rounded-[24px] text-slate-800 text-xs md:text-sm font-semibold outline-none transition-all duration-250 resize-none min-h-[110px] placeholder-slate-400"
          style={{ fontFamily: "var(--font-sans)" }}
        />

        {/* Gold button positioned comfortably above the left rounded curve */}
        <button
          type="submit"
          className="px-8 py-3.5 bg-gold hover:bg-primary text-white hover:text-white text-xs font-black uppercase tracking-widest rounded-full shadow-md transition-all duration-300 mt-2 ml-4 self-start flex items-center gap-2"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          <span>ENROLL NOW</span>
          <span>→</span>
        </button>
      </form>
    </div>
  );
}

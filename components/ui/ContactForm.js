"use client";

import { useState } from "react";

/**
 * A clean, simple, and modern Contact Enquiry Form for the Contact Us page.
 * Condenses name/email onto a single row, sets rows to 3, and removes phone.
 */
export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center flex flex-col items-center justify-center min-h-[260px] w-full py-4 animate-fade-in">
        <div className="w-12 h-12 bg-gold/15 text-primary rounded-full flex items-center justify-center mb-4 shrink-0">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-primary text-base font-bold uppercase mb-2" style={{ fontFamily: "var(--font-collegiate)" }}>
          Message Sent!
        </h3>
        <p className="text-slate-500 text-[11px] leading-relaxed mb-6 max-w-[280px]" style={{ fontFamily: "var(--font-sans)" }}>
          Thank you, <strong>{formData.name}</strong>. Your message has been received. We'll be in touch.
        </p>
        <button 
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", message: "" });
          }}
          className="px-6 py-2.5 bg-primary hover:bg-gold text-white hover:text-primary text-[10px] font-black uppercase tracking-wider rounded-xl transition-all duration-300"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 w-full pt-2">
      <div className="space-y-1 pb-3 border-b border-slate-100">
        <h3 className="text-primary text-base font-black uppercase tracking-wide" style={{ fontFamily: "var(--font-collegiate)" }}>
          Send Message
        </h3>
        <p className="text-slate-400 text-[10px] font-semibold" style={{ fontFamily: "var(--font-sans)" }}>
          Have a question? We would love to hear from you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {/* Name and Email side-by-side on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-gold/30 focus:bg-white rounded-xl text-slate-800 text-xs font-semibold outline-none transition-all duration-250 placeholder-slate-400"
            style={{ fontFamily: "var(--font-sans)" }}
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-gold/30 focus:bg-white rounded-xl text-slate-800 text-xs font-semibold outline-none transition-all duration-250 placeholder-slate-400"
            style={{ fontFamily: "var(--font-sans)" }}
          />
        </div>

        <div>
          <textarea
            required
            rows={3}
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-gold/30 focus:bg-white rounded-xl text-slate-800 text-xs font-semibold outline-none transition-all duration-250 placeholder-slate-400 resize-none"
            style={{ fontFamily: "var(--font-sans)" }}
          />
        </div>

        <button 
          type="submit"
          className="w-full py-3.5 bg-primary hover:bg-gold text-white hover:text-primary text-[10px] font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-sm"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Send Message ➔
        </button>
      </form>
    </div>
  );
}

"use client";

import { useState } from "react";
import AdmissionInput from "./AdmissionInput";

/**
 * Modern Full-Width/Responsive AdmissionEnquiryForm component.
 */
export default function AdmissionEnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "BA English",
    shift: "Shift I"
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border-2 border-slate-200/80 rounded-[36px] p-10 md:p-16 text-center shadow-lg max-w-4xl mx-auto">
        <div className="w-16 h-16 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-primary text-2xl font-bold uppercase mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
          Enquiry Submitted
        </h3>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto" style={{ fontFamily: "var(--font-sans)" }}>
          Thank you, <strong>{formData.name}</strong>. Your enquiry for <strong>{formData.course} ({formData.shift})</strong> has been successfully logged. Our academic counselors will contact you shortly.
        </p>
        <button 
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", phone: "", course: "BA English", shift: "Shift I" });
          }}
          className="px-10 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-sm"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-slate-200/70 rounded-[36px] p-8 md:p-12 shadow-[0_8px_30px_rgba(0,28,69,0.01)] hover:border-primary/20 transition-all duration-350 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-primary text-2xl md:text-3xl font-extrabold uppercase tracking-wide mb-2" style={{ fontFamily: "var(--font-collegiate)" }}>
          Admission Enquiry
        </h3>
        <p className="text-slate-400 text-xs md:text-sm" style={{ fontFamily: "var(--font-sans)" }}>
          Fill out the form below and start your academic journey with us
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Name, Email, Phone */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AdmissionInput
            label="Full Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
          />
          
          <AdmissionInput
            label="Email Address"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Enter your email address"
          />
          
          <AdmissionInput
            label="Phone Number"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Enter 10-digit number"
          />
        </div>
        
        {/* Row 2: Course, Shift */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AdmissionInput
            label="Select Course"
            type="select"
            required
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
          >
            <option value="BA English">BA English</option>
            <option value="BA Tamil Literature">BA Tamil Literature</option>
            <option value="B.Com">B.Com General</option>
            <option value="B.Sc Computer Science">B.Sc Computer Science</option>
          </AdmissionInput>
          
          <AdmissionInput
            label="Preferred Shift"
            type="select"
            required
            value={formData.shift}
            onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
          >
            <option value="Shift I">Shift I</option>
            <option value="Shift II">Shift II</option>
          </AdmissionInput>
        </div>

        <div className="text-center pt-4">
          <button
            type="submit"
            className="px-12 py-4 bg-gold hover:bg-primary text-primary hover:text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            Submit enquiry
          </button>
        </div>
      </form>
    </div>
  );
}

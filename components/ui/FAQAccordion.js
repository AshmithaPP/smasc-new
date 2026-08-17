"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

/**
 * Modern FAQAccordion component with support for both light and dark themes.
 * 
 * Props:
 *  - faqs: Array of { question: string, answer: string }
 *  - theme: "light" (dark text for white background) | "dark" (white text for dark/blue background)
 */
export default function FAQAccordion({ faqs, theme = "light" }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!faqs || faqs.length === 0) return null;

  const isDark = theme === "dark";

  return (
    <div className="w-full space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div 
            key={idx} 
            className={`border-b transition-all duration-300 overflow-hidden bg-transparent ${
              isDark ? "border-white/10" : "border-slate-200/80"
            }`}
          >
            <button
              onClick={() => toggleFAQ(idx)}
              className={`w-full py-6 flex items-center justify-between text-left gap-6 font-bold text-sm md:text-base lg:text-lg transition-colors duration-250 outline-none group ${
                isDark 
                  ? "text-white hover:text-gold" 
                  : "text-slate-800 hover:text-primary"
              }`}
              style={{ fontFamily: "var(--font-ui)" }}
            >
              <span className="group-hover:translate-x-1 transition-transform duration-300 select-none">
                {faq.question}
              </span>
              <span className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-350 shrink-0 ${
                isOpen 
                  ? "bg-gold border-gold text-primary rotate-180" 
                  : isDark
                    ? "bg-white/5 border-white/20 text-white group-hover:border-gold group-hover:text-gold"
                    : "bg-white border-slate-200 text-slate-400 group-hover:border-primary/20 group-hover:text-primary"
              }`}>
                <FaChevronDown className="text-[10px]" />
              </span>
            </button>
            <div 
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div 
                className={`pb-6 pr-10 text-xs md:text-sm leading-relaxed font-medium ${
                  isDark ? "text-slate-300" : "text-slate-500"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

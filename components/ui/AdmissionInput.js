import React from "react";

export default function AdmissionInput({
  label,
  required = false,
  type = "text",
  placeholder = "",
  value,
  onChange,
  disabled = false,
  children,
  ...props
}) {
  return (
    <div className="relative w-full group">
      {/* Label intersecting the top border */}
      {label && (
        <label 
          className="absolute left-4 top-0 -translate-y-1/2 bg-white px-2 text-[10px] md:text-[11px] font-extrabold tracking-wider uppercase text-[#001C45]/85 group-focus-within:text-[#e0bc20] group-hover:text-[#e0bc20] transition-all duration-300 pointer-events-none z-10" 
          style={{ fontFamily: "var(--font-ui)" }}
        >
          {label} {required && <span className="text-rose-500 font-bold">*</span>}
        </label>
      )}
      
      {type === "select" ? (
        <div className="relative">
          <select
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full px-5 py-3.5 bg-white border-2 border-[#001C45]/60 rounded-2xl text-[#001C45] text-xs md:text-sm font-bold outline-none focus:border-[#e0bc20] focus:text-[#001C45] hover:border-[#001C45] transition-all duration-300 appearance-none cursor-pointer"
            style={{ fontFamily: "var(--font-sans)" }}
            required={required}
            {...props}
          >
            {children}
          </select>
          {/* Custom Select Chevron arrow */}
          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#001C45]/70">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </div>
        </div>
      ) : type === "textarea" ? (
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full px-5 py-3.5 bg-white border-2 border-[#001C45]/60 rounded-2xl text-[#001C45] text-xs md:text-sm font-bold outline-none focus:border-[#e0bc20] hover:border-[#001C45] transition-all duration-300 resize-none min-h-[100px]"
          style={{ fontFamily: "var(--font-sans)" }}
          required={required}
          {...props}
        />
      ) : (
        <div className="relative flex items-stretch">
          {type === "tel" && (
            <span className="flex items-center justify-center bg-[#001C45]/5 border-y-2 border-l-2 border-[#001C45]/60 px-4 rounded-l-2xl text-[#001C45] text-xs md:text-sm font-extrabold border-r-0">
              +91
            </span>
          )}
          <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full px-5 py-3.5 bg-white border-2 border-[#001C45]/60 text-[#001C45] text-xs md:text-sm font-bold outline-none focus:border-[#e0bc20] hover:border-[#001C45] transition-all duration-300 ${
              type === "tel" ? "rounded-r-2xl border-l-2" : "rounded-2xl"
            }`}
            style={{ fontFamily: "var(--font-sans)" }}
            required={required}
            {...props}
          />
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { FaCheckCircle, FaUser, FaGraduationCap, FaUsers, FaFileInvoice, FaShieldAlt } from "react-icons/fa";
import AdmissionInput from "@/components/ui/AdmissionInput";

export default function AdmissionForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Personal Details
    studentName: "",
    dob: "",
    age: "",
    gender: "",
    contactNumber: "",
    emailId: "",
    streetAddress: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    nationality: "",
    motherTongue: "",
    religion: "",
    community: "",

    // Step 2: Academic Details
    schoolName: "",
    place: "",
    board: "",
    yearOfPassing: "",
    marksObtained: "",
    subjects12th: "",

    // Step 3: Course & Parent Details
    programme: "",
    courseSelected: "",
    fatherName: "",
    motherName: "",
    parentsOccupation: "",
    parentsIncome: "",
    parentsContact: "",
    guardianName: "",
    guardianRelationship: "",
    guardianContact: "",
    guardianAddress: "",

    // Step 4: Submission checks
    documentsSubmitted: {
      plusOneMark: false,
      plusTwoMark: false,
      transferCertificate: false,
      conductCertificate: false,
      migrationCertificate: false,
      communityCertificate: false,
      threePhotos: false,
      medicalFitness: false,
      specialCategory: false,
      eligibilityCertificate: false,
      aadhaarXerox: false,
    },
    declarationAccepted: false,
    termsAccepted: false,
    dateOfApplication: "12-Aug-2026",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [validationError, setValidationError] = useState("");

  const handleTextChange = (field, val) => {
    setValidationError("");
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleDocCheckboxChange = (docKey) => {
    setFormData((prev) => ({
      ...prev,
      documentsSubmitted: {
        ...prev.documentsSubmitted,
        [docKey]: !prev.documentsSubmitted[docKey],
      },
    }));
  };

  const handleCheckboxChange = (field) => {
    setFormData((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // Basic validation checks for each step
  const validateStep = (step) => {
    if (step === 1) {
      if (
        !formData.studentName ||
        !formData.dob ||
        !formData.age ||
        !formData.gender ||
        !formData.contactNumber ||
        !formData.emailId ||
        !formData.streetAddress ||
        !formData.city ||
        !formData.state ||
        !formData.pincode ||
        !formData.nationality ||
        !formData.motherTongue ||
        !formData.religion ||
        !formData.community
      ) {
        return "Please fill out all required fields in the Personal Details section.";
      }
    } else if (step === 2) {
      if (
        !formData.schoolName ||
        !formData.place ||
        !formData.board ||
        !formData.yearOfPassing ||
        !formData.marksObtained
      ) {
        return "Please fill out all required fields in the Academic Details section.";
      }
    } else if (step === 3) {
      if (
        !formData.programme ||
        !formData.courseSelected ||
        !formData.fatherName ||
        !formData.motherName ||
        !formData.parentsOccupation ||
        !formData.parentsIncome ||
        !formData.parentsContact
      ) {
        return "Please fill out all required Course & Parent Details.";
      }
    } else if (step === 4) {
      if (!formData.declarationAccepted || !formData.termsAccepted) {
        return "You must accept the Declaration and Terms & Conditions to submit.";
      }
    }
    return "";
  };

  const handleNext = (e) => {
    e.preventDefault();
    const error = validateStep(currentStep);
    if (error) {
      setValidationError(error);
      return;
    }
    setValidationError("");
    setCurrentStep((prev) => prev + 1);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  const handleBack = () => {
    setValidationError("");
    setCurrentStep((prev) => prev - 1);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateStep(4);
    if (error) {
      setValidationError(error);
      return;
    }
    setValidationError("");
    setFormSubmitted(true);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  // Course options helper mapping
  const getCourseOptions = () => {
    if (formData.programme === "UG") {
      return (
        <>
          <option value="">-- Select Course --</option>
          <option value="BA_TAMIL">B.A. Tamil Literature</option>
          <option value="BA_ENGLISH">B.A. English</option>
          <option value="BBA">B.B.A.</option>
          <option value="BCOM_GEN">B.Com General</option>
          <option value="BCOM_AF">B.Com Accounting & Finance</option>
          <option value="BCOM_BM">B.Com Bank Management</option>
          <option value="BCOM_CA">B.Com Computer Applications</option>
          <option value="BCOM_CS">B.Com Corporate Secretaryship</option>
          <option value="BSC_MATHS">B.Sc. Mathematics</option>
          <option value="BSC_PHYSICS">B.Sc. Physics</option>
          <option value="BSC_CS">B.Sc. Computer Science</option>
          <option value="BCA">B.C.A.</option>
        </>
      );
    } else if (formData.programme === "PG") {
      return (
        <>
          <option value="">-- Select Course --</option>
          <option value="MCOM">M.Com. General</option>
        </>
      );
    }
    return <option value="">-- Select Programme First --</option>;
  };

  if (formSubmitted) {
    return (
      <div className="bg-white rounded-[36px] p-8 md:p-16 border border-slate-200/80 shadow-[0_15px_50px_rgba(0,28,69,0.04)] max-w-3xl mx-auto text-center space-y-6 transition-all duration-500 ease-in-out scale-100">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-sm animate-bounce">
          <FaCheckCircle className="text-4xl" />
        </div>
        <h2 className="text-3xl font-extrabold text-[#001c45]" style={{ fontFamily: "var(--font-collegiate)" }}>
          Application Submitted!
        </h2>
        <p className="text-slate-600 max-w-md mx-auto leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
          Thank you for applying. Your admission enquiry has been successfully logged. Please note your application date: <strong className="text-[#001c45]">{formData.dateOfApplication}</strong>. Our counselors will contact you shortly regarding documentation verification.
        </p>
        <button
          onClick={() => {
            setFormData({
              studentName: "", dob: "", age: "", gender: "", contactNumber: "", emailId: "",
              streetAddress: "", addressLine2: "", city: "", state: "", pincode: "", country: "India",
              nationality: "", motherTongue: "", religion: "", community: "",
              schoolName: "", place: "", board: "", yearOfPassing: "", marksObtained: "", subjects12th: "",
              programme: "", courseSelected: "", fatherName: "", motherName: "", parentsOccupation: "",
              parentsIncome: "", parentsContact: "", guardianName: "", guardianRelationship: "",
              guardianContact: "", guardianAddress: "",
              documentsSubmitted: {
                plusOneMark: false, plusTwoMark: false, transferCertificate: false, conductCertificate: false,
                migrationCertificate: false, communityCertificate: false, threePhotos: false, medicalFitness: false,
                specialCategory: false, eligibilityCertificate: false, aadhaarXerox: false,
              },
              declarationAccepted: false, termsAccepted: false, dateOfApplication: "12-Aug-2026",
            });
            setFormSubmitted(false);
            setCurrentStep(1);
          }}
          className="py-3 px-8 bg-[#001c45] hover:bg-[#f6d12e] text-[#f6d12e] hover:text-[#001c45] text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-md"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* progress indicators track */}
      <div className="bg-[#001c45] text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md border border-[#001c45]/20">
        <div className="space-y-1">
          <p className="text-[#f6d12e] text-[10px] font-extrabold tracking-widest uppercase" style={{ fontFamily: "var(--font-ui)" }}>
            Step {currentStep} of 4
          </p>
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-wide" style={{ fontFamily: "var(--font-collegiate)" }}>
            {currentStep === 1 && "Personal & Contact Details"}
            {currentStep === 2 && "Academic Qualification Details"}
            {currentStep === 3 && "Course & Family Details"}
            {currentStep === 4 && "Checklist & Submission"}
          </h2>
        </div>
        
        {/* Fill bar indicator */}
        <div className="flex items-center gap-3 w-full md:w-64">
          <div className="h-2 bg-white/10 rounded-full flex-grow overflow-hidden">
            <div 
              className="h-full bg-[#f6d12e] transition-all duration-500 ease-out" 
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
          <span className="text-xs font-black text-[#f6d12e] tracking-wider">
            {Math.round((currentStep / 4) * 100)}%
          </span>
        </div>
      </div>

      {/* Main Form Fields Panel */}
      <form onSubmit={currentStep === 4 ? handleSubmit : handleNext} className="bg-white rounded-[32px] p-8 md:p-12 shadow-[0_4px_30px_rgba(0,28,69,0.02)] border border-slate-200/80 transition-all duration-300">
        
        {validationError && (
          <div className="mb-8 p-4 bg-[#001c45]/5 border border-[#001c45]/15 text-[#001c45] rounded-xl text-xs md:text-sm font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e0bc20] shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* STEP 1: Personal Details */}
        {currentStep === 1 && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <FaUser className="text-[#001c45]" />
              <h3 className="text-base font-extrabold tracking-widest text-[#001c45] uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                Student Particulars
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AdmissionInput
                label="Student Name"
                required
                value={formData.studentName}
                onChange={(e) => handleTextChange("studentName", e.target.value)}
                placeholder="Enter Full Name"
              />
              <AdmissionInput
                label="Date of Birth"
                type="date"
                required
                value={formData.dob}
                onChange={(e) => handleTextChange("dob", e.target.value)}
              />
              <AdmissionInput
                label="Age"
                type="number"
                required
                value={formData.age}
                onChange={(e) => handleTextChange("age", e.target.value)}
                placeholder="Enter Age"
              />
              <AdmissionInput
                label="Gender"
                type="select"
                required
                value={formData.gender}
                onChange={(e) => handleTextChange("gender", e.target.value)}
              >
                <option value="">-- Select Gender --</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Transgender">Transgender</option>
              </AdmissionInput>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <AdmissionInput
                label="Contact Number"
                type="tel"
                required
                value={formData.contactNumber}
                onChange={(e) => handleTextChange("contactNumber", e.target.value)}
                placeholder="Mobile number"
              />
              <AdmissionInput
                label="Email Id"
                type="email"
                required
                value={formData.emailId}
                onChange={(e) => handleTextChange("emailId", e.target.value)}
                placeholder="example@mail.com"
              />
            </div>

            <div className="space-y-6 pt-4 border-t border-slate-100">
              <h4 className="text-xs font-extrabold tracking-wider text-slate-500 uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                Residential Address
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AdmissionInput
                  label="Street Address"
                  required
                  value={formData.streetAddress}
                  onChange={(e) => handleTextChange("streetAddress", e.target.value)}
                  placeholder="Door No, Street Name"
                />
                <AdmissionInput
                  label="Address Line 2"
                  value={formData.addressLine2}
                  onChange={(e) => handleTextChange("addressLine2", e.target.value)}
                  placeholder="Apartment, Area (Optional)"
                />
                <AdmissionInput
                  label="City"
                  required
                  value={formData.city}
                  onChange={(e) => handleTextChange("city", e.target.value)}
                  placeholder="City Name"
                />
                <AdmissionInput
                  label="State"
                  required
                  value={formData.state}
                  onChange={(e) => handleTextChange("state", e.target.value)}
                  placeholder="State Name"
                />
                <AdmissionInput
                  label="Pincode"
                  required
                  value={formData.pincode}
                  onChange={(e) => handleTextChange("pincode", e.target.value)}
                  placeholder="600001"
                />
                <AdmissionInput
                  label="Country"
                  required
                  value={formData.country}
                  onChange={(e) => handleTextChange("country", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <AdmissionInput
                label="Nationality"
                required
                value={formData.nationality}
                onChange={(e) => handleTextChange("nationality", e.target.value)}
                placeholder="e.g. Indian"
              />
              <AdmissionInput
                label="Mother Tongue"
                required
                value={formData.motherTongue}
                onChange={(e) => handleTextChange("motherTongue", e.target.value)}
                placeholder="e.g. Tamil"
              />
              <AdmissionInput
                label="Religion"
                required
                value={formData.religion}
                onChange={(e) => handleTextChange("religion", e.target.value)}
                placeholder="e.g. Hindu"
              />
              <AdmissionInput
                label="Community"
                type="select"
                required
                value={formData.community}
                onChange={(e) => handleTextChange("community", e.target.value)}
              >
                <option value="">-- Select Community --</option>
                <option value="OC">OC</option>
                <option value="BC">BC</option>
                <option value="BCM">BCM</option>
                <option value="MBC">MBC / DNC</option>
                <option value="SC">SC</option>
                <option value="SCA">SCA</option>
                <option value="ST">ST</option>
              </AdmissionInput>
            </div>
          </div>
        )}

        {/* STEP 2: Academic Qualifications */}
        {currentStep === 2 && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <FaGraduationCap className="text-[#001c45]" />
              <h3 className="text-base font-extrabold tracking-widest text-[#001c45] uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                Prior Academic Details
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AdmissionInput
                label="School/College Name"
                required
                value={formData.schoolName}
                onChange={(e) => handleTextChange("schoolName", e.target.value)}
                placeholder="Enter last studied Institution"
              />
              <AdmissionInput
                label="Place"
                required
                value={formData.place}
                onChange={(e) => handleTextChange("place", e.target.value)}
                placeholder="e.g. Chennai"
              />
              <AdmissionInput
                label="Board/University"
                type="select"
                required
                value={formData.board}
                onChange={(e) => handleTextChange("board", e.target.value)}
              >
                <option value="">-- Select Board --</option>
                <option value="State Board">Tamil Nadu State Board</option>
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="Other">Other Board</option>
              </AdmissionInput>
              <AdmissionInput
                label="Year of Passing"
                type="number"
                required
                value={formData.yearOfPassing}
                onChange={(e) => handleTextChange("yearOfPassing", e.target.value)}
                placeholder="e.g. 2026"
              />
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <AdmissionInput
                label="Marks Obtained (%)"
                type="number"
                required
                value={formData.marksObtained}
                onChange={(e) => handleTextChange("marksObtained", e.target.value)}
                placeholder="Percentage (e.g. 85)"
              />
              <AdmissionInput
                label="Subject Studied in 12th"
                type="textarea"
                value={formData.subjects12th}
                onChange={(e) => handleTextChange("subjects12th", e.target.value)}
                placeholder="Example: Tamil, English, Math's, Commerce, Accountancy, Computer Science, Economics"
              />
            </div>
          </div>
        )}

        {/* STEP 3: Course & Parent Details */}
        {currentStep === 3 && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <FaUsers className="text-[#001c45]" />
              <h3 className="text-base font-extrabold tracking-widest text-[#001c45] uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                Program Selection &amp; Family Info
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <AdmissionInput
                label="Select Programmes"
                type="select"
                required
                value={formData.programme}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, programme: e.target.value, courseSelected: "" }));
                }}
              >
                <option value="">-- Select Programme --</option>
                <option value="UG">Undergraduate (U.G.)</option>
                <option value="PG">Postgraduate (P.G.)</option>
              </AdmissionInput>
              
              <AdmissionInput
                label="Courses Offered"
                type="select"
                required
                disabled={!formData.programme}
                value={formData.courseSelected}
                onChange={(e) => handleTextChange("courseSelected", e.target.value)}
              >
                {getCourseOptions()}
              </AdmissionInput>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <AdmissionInput
                label="Father's Name"
                required
                value={formData.fatherName}
                onChange={(e) => handleTextChange("fatherName", e.target.value)}
                placeholder="Father's Full Name"
              />
              <AdmissionInput
                label="Mother's Name"
                required
                value={formData.motherName}
                onChange={(e) => handleTextChange("motherName", e.target.value)}
                placeholder="Mother's Full Name"
              />
              <AdmissionInput
                label="Parents Occupation"
                required
                value={formData.parentsOccupation}
                onChange={(e) => handleTextChange("parentsOccupation", e.target.value)}
                placeholder="Occupation details"
              />
              <AdmissionInput
                label="Income (per month)"
                required
                value={formData.parentsIncome}
                onChange={(e) => handleTextChange("parentsIncome", e.target.value)}
                placeholder="e.g. 25000"
              />
              <AdmissionInput
                label="Parent's Contact Number"
                type="tel"
                required
                value={formData.parentsContact}
                onChange={(e) => handleTextChange("parentsContact", e.target.value)}
                placeholder="Mobile number"
              />
            </div>

            <div className="space-y-6 pt-6 border-t border-slate-100">
              <h4 className="text-xs font-extrabold tracking-wider text-slate-500 uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                Guardian Details (Optional)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AdmissionInput
                  label="Guardian Name"
                  value={formData.guardianName}
                  onChange={(e) => handleTextChange("guardianName", e.target.value)}
                  placeholder="Guardian Name"
                />
                <AdmissionInput
                  label="Relationship to Student"
                  value={formData.guardianRelationship}
                  onChange={(e) => handleTextChange("guardianRelationship", e.target.value)}
                  placeholder="e.g. Uncle"
                />
                <AdmissionInput
                  label="Guardian Contact"
                  type="tel"
                  value={formData.guardianContact}
                  onChange={(e) => handleTextChange("guardianContact", e.target.value)}
                  placeholder="Mobile number"
                />
                <AdmissionInput
                  label="Guardian Address"
                  value={formData.guardianAddress}
                  onChange={(e) => handleTextChange("guardianAddress", e.target.value)}
                  placeholder="Complete Address"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Submission Checks & Declaration */}
        {currentStep === 4 && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <FaFileInvoice className="text-[#001c45]" />
              <h3 className="text-base font-extrabold tracking-widest text-[#001c45] uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                Checklist &amp; Verification
              </h3>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-extrabold text-slate-400 tracking-wider uppercase mb-3" style={{ fontFamily: "var(--font-ui)" }}>
                Check documents to be submitted at the time of admission:
              </p>
              
              {/* Checkbox grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: "plusOneMark", label: "+1 Mark Statement" },
                  { key: "plusTwoMark", label: "+2 Mark Statement" },
                  { key: "transferCertificate", label: "Transfer certificate" },
                  { key: "conductCertificate", label: "Conduct certificate" },
                  { key: "migrationCertificate", label: "Migration certificate (other state/NRI only)" },
                  { key: "communityCertificate", label: "Community certificate" },
                  { key: "threePhotos", label: "Three passport size photographs" },
                  { key: "medicalFitness", label: "Medical fitness certificate" },
                  { key: "specialCategory", label: "Proof for special category (if applicable)" },
                  { key: "eligibilityCertificate", label: "Eligibility certificate (if applicable)" },
                  { key: "aadhaarXerox", label: "Aadhaar Card Xerox" },
                ].map((doc) => (
                  <label 
                    key={doc.key} 
                    className="flex items-start gap-3 p-4 bg-slate-50 border border-slate-200/60 rounded-2xl cursor-pointer hover:bg-slate-100/50 hover:border-slate-300 transition-all duration-200"
                  >
                    <input
                      type="checkbox"
                      checked={formData.documentsSubmitted[doc.key]}
                      onChange={() => handleDocCheckboxChange(doc.key)}
                      className="mt-0.5 w-4.5 h-4.5 rounded border-slate-300 text-[#001c45] focus:ring-[#001c45]"
                    />
                    <span className="text-xs md:text-sm font-semibold text-slate-700 leading-normal select-none">
                      {doc.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <h4 className="text-xs font-extrabold tracking-wider text-slate-500 uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                Declaration
              </h4>
              
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.declarationAccepted}
                    onChange={() => handleCheckboxChange("declarationAccepted")}
                    className="mt-1 w-4.5 h-4.5 rounded border-slate-300 text-[#001c45] focus:ring-[#001c45]"
                  />
                  <span className="text-xs md:text-sm font-semibold text-slate-700 leading-relaxed select-none">
                    I declare that the above information is true and correct to the best of my knowledge and belief. <span className="text-[#e0bc20] font-bold">*</span>
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.termsAccepted}
                    onChange={() => handleCheckboxChange("termsAccepted")}
                    className="mt-1 w-4.5 h-4.5 rounded border-slate-300 text-[#001c45] focus:ring-[#001c45]"
                  />
                  <span className="text-xs md:text-sm font-semibold text-slate-700 leading-relaxed select-none">
                    I accept the Terms and Conditions. <span className="text-[#e0bc20] font-bold">*</span>
                  </span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <AdmissionInput
                label="Date of Application"
                required
                disabled
                value={formData.dateOfApplication}
                onChange={() => {}}
              />
            </div>
          </div>
        )}

        {/* Action Button Triggers */}
        <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-between gap-4">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="py-3.5 px-8 border-2 border-slate-200 hover:border-[#001c45] text-slate-600 hover:text-[#001c45] text-xs font-extrabold uppercase tracking-widest rounded-2xl transition-all duration-300"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Back
            </button>
          )}
          
          <div className="ml-auto">
            {currentStep < 4 ? (
              <button
                type="submit"
                className="py-3.5 px-10 bg-[#001c45] hover:bg-[#f6d12e] text-[#f6d12e] hover:text-[#001c45] text-xs font-extrabold uppercase tracking-widest rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                className="py-3.5 px-12 bg-[#f6d12e] hover:bg-[#001c45] text-[#001c45] hover:text-white text-xs font-extrabold uppercase tracking-widest rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Submit Form
              </button>
            )}
          </div>
        </div>

        {/* Confidentiality Notice */}
        <p className="text-[10px] md:text-xs text-center text-[#001c45]/70 mt-8 leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: "var(--font-sans)" }}>
          <strong className="text-[#001c45] font-extrabold uppercase">Security Warning &amp; Policy:</strong> Do not submit confidential information such as credit card details, mobile and ATM PINs, OTPs, account passwords, etc. <span className="text-[#e0bc20] font-bold">Report Abuse</span>.
        </p>

      </form>

    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { 
  FaBuilding, 
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaMobileAlt,
  FaEnvelope,
  FaGlobe
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/ui/ContactForm";

export const metadata = {
  title: "Contact Us | Sri Muthukumaran Arts and Science College (SMASC) Chennai",
  description: "Get in touch with Sri Muthukumaran Arts and Science College (SMASC). Find our campus location map, phone numbers, email addresses, and admission enquiry form.",
};

export default function ContactUsPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact-us" }
  ];

  return (
    <main className="w-full bg-white relative overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* ══ SECTION 1: HERO BANNER ══ */}
      <section className="relative h-[45vh] min-h-[300px] max-h-[450px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="Contact Us Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        {/* Navy/Primary overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        {/* Floating breadcrumbs and text content */}
        <div className="max-w-[1200px] mx-auto w-full px-6 flex flex-col justify-between py-12 relative z-20">
          <div>
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="space-y-6 max-w-4xl">
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black uppercase leading-tight tracking-tight animate-fade-in" style={{ fontFamily: "var(--font-collegiate)" }}>
              Contact Us
            </h1>
            <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-2xl leading-relaxed">
              Have questions or need guidance? Reach out to our campus office, admission coordinators, or administrative representatives. We are here to support your educational journey.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECTION 2: MAIN CONTACT LAYOUT (DETAILS, FORM, MAP) ══ */}
      <section className="py-20 bg-white relative overflow-hidden border-t border-slate-100">
        {/* Decorative subtle ambient blurs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] -mr-64 -mt-64 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] -ml-64 -mb-64 pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Direct Text Details (lg:col-span-6) */}
            <div className="lg:col-span-6 space-y-12">
              <div>
                <span className="text-gold text-[10px] font-black uppercase tracking-widest block mb-2" style={{ fontFamily: "var(--font-ui)" }}>
                  Get In Touch
                </span>
                <h2 className="text-primary text-3xl font-extrabold uppercase leading-tight tracking-tight mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
                  Sri Muthukumaran College
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed max-w-md font-sans">
                  Connecting students, administration and campus departments. Reach out directly using our contact information below.
                </p>
              </div>

              {/* College Details Section */}
              <div className="space-y-6">
                {/* College Address */}
                <div className="flex gap-5">
                  <div className="text-primary mt-1.5 shrink-0">
                    <FaMapMarkerAlt className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1" style={{ fontFamily: "var(--font-ui)" }}>College Campus Address</h4>
                    <a 
                      href="https://maps.app.goo.gl/K4TvAZNmFc1N4dHt9" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-700 text-sm md:text-base font-semibold hover:text-primary transition-colors leading-relaxed"
                    >
                      Sri Muthukumaran Arts And Science College, <br />
                      Indira Nagar, Chikkarayapuram, Chennai, Tamil Nadu 600069
                    </a>
                  </div>
                </div>

                {/* College Phones */}
                <div className="flex gap-5">
                  <div className="text-primary mt-1.5 shrink-0">
                    <FaPhoneAlt className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1" style={{ fontFamily: "var(--font-ui)" }}>Landline Numbers</h4>
                    <p className="text-slate-700 text-sm md:text-base font-semibold leading-relaxed">
                      044-24780769, 044-24780869
                    </p>
                  </div>
                </div>

                {/* Admission Mobile */}
                <div className="flex gap-5">
                  <div className="text-primary mt-1.5 shrink-0">
                    <FaMobileAlt className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1" style={{ fontFamily: "var(--font-ui)" }}>Admission Mobile</h4>
                    <p className="text-slate-700 text-sm md:text-base font-semibold leading-relaxed">
                      +91 94446 07869, 94449 60769
                    </p>
                  </div>
                </div>

                {/* College Emails */}
                <div className="flex gap-5">
                  <div className="text-primary mt-1.5 shrink-0">
                    <FaEnvelope className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1" style={{ fontFamily: "var(--font-ui)" }}>Email Addresses</h4>
                    <p className="text-slate-700 text-sm md:text-base font-semibold leading-relaxed">
                      <a href="mailto:smasc.edu@gmail.com" className="hover:text-primary transition-colors">smasc.edu@gmail.com</a>, <br />
                      <a href="mailto:smasc_admission@smasc.edu.in" className="hover:text-primary transition-colors">smasc_admission@smasc.edu.in</a>
                    </p>
                  </div>
                </div>

                {/* College Website */}
                <div className="flex gap-5">
                  <div className="text-primary mt-1.5 shrink-0">
                    <FaGlobe className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1" style={{ fontFamily: "var(--font-ui)" }}>Official Website</h4>
                    <p className="text-slate-700 text-sm md:text-base font-semibold leading-relaxed">
                      <a href="https://www.smasc.edu.in" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">www.smasc.edu.in</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-slate-100 my-8" />

              {/* Trust Details Section ("Run By") */}
              <div className="space-y-6">
                <div>
                  <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-1" style={{ fontFamily: "var(--font-ui)" }}>
                    Administered By
                  </span>
                  <h3 className="text-primary text-xl font-bold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                    Sri Muthukumaran Educational Trust
                  </h3>
                </div>

                {/* Trust Address */}
                <div className="flex gap-5">
                  <div className="text-primary mt-1.5 shrink-0">
                    <FaBuilding className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1" style={{ fontFamily: "var(--font-ui)" }}>Trust Address</h4>
                    <a 
                      href="https://maps.app.goo.gl/K4TvAZNmFc1N4dHt9" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-700 text-sm md:text-base font-semibold hover:text-primary transition-colors leading-relaxed"
                    >
                      Sri Muthukumaran Educational Trust, <br />
                      Indira Nagar, Chikkarayapuram, Chennai, Tamil Nadu 600069
                    </a>
                  </div>
                </div>

                {/* Trust Phone */}
                <div className="flex gap-5">
                  <div className="text-primary mt-1.5 shrink-0">
                    <FaPhoneAlt className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1" style={{ fontFamily: "var(--font-ui)" }}>Trust contact Numbers</h4>
                    <p className="text-slate-700 text-sm md:text-base font-semibold leading-relaxed">
                      044-23662422, 044-23662399
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Enquiry Form & Google Map (lg:col-span-6) */}
            <div className="lg:col-span-6 space-y-10">
              
              {/* Form Block (clean input fields, no border card box) */}
              <div className="space-y-6">
                <div>
                  <span className="text-gold text-[10px] font-black uppercase tracking-widest block mb-2" style={{ fontFamily: "var(--font-ui)" }}>
                    Enquiry Form
                  </span>
                  <h3 className="text-primary text-2xl font-extrabold uppercase leading-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
                    Send Us a Message
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-sans mt-1">
                    Please fill out the form below, and we will get back to you shortly.
                  </p>
                </div>
                <ContactForm />
              </div>

              {/* Google Map Box */}
              <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm aspect-[16/10] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.31830316397!2d80.1051568!3d13.0153909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5260312f08e22d%3A0x1e9fa6877f81e2b9!2sSri%20Muthukumaran%20Arts%20And%20Science%20College!5e0!3m2!1sen!2sin!4v1716942000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sri Muthukumaran Arts and Science College Map Location"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

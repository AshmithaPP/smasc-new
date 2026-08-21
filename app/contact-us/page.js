import Link from "next/link";
import Image from "next/image";
import { 
  FaBuilding, 
  FaUserGraduate,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/ui/ContactForm";
import ScrollReveal from "@/components/ui/ScrollReveal";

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
      {/* ══ HERO BANNER ══ matches standard h-[45vh] for simple modern utility subpages */}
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

      {/* ══ SECTION 1: DUAL-COLUMN CONTACT DASHBOARD ══ */}
      <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
        {/* Decorative subtle ambient blurs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] -mr-64 -mt-64 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] -ml-64 -mb-64 pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Address Directory & Contact Form (7 Columns) */}
            <ScrollReveal className="lg:col-span-7 bg-white rounded-[32px] p-6 border border-slate-100 shadow-[0_10px_35px_rgba(0,28,69,0.02)] flex flex-col justify-between lg:h-[460px] space-y-4">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-gold text-[10px] font-black uppercase tracking-widest" style={{ fontFamily: "var(--font-ui)" }}>
                    Get In Touch
                  </span>
                  <h2 className="text-primary text-xl md:text-2xl font-extrabold uppercase leading-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
                    Sri Muthukumaran College
                  </h2>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Connecting students, administration and campus departments. Reach out directly using our contact information below.
                  </p>
                </div>

                {/* Inline Contacts Row */}
                <div className="flex flex-wrap items-center gap-3 text-[11px] border-y border-slate-100 py-4">
                  <div className="px-3.5 py-1.5 bg-gold/10 text-primary border border-gold/20 rounded-full flex items-center gap-2 font-bold transition-all duration-200 hover:bg-gold/15">
                    <FaMapMarkerAlt className="text-xs shrink-0" />
                    <span>Chikkarayapuram, Chennai - 69</span>
                  </div>
                  <div className="px-3.5 py-1.5 bg-primary/5 text-primary border border-primary/10 rounded-full flex items-center gap-2 font-bold transition-all duration-200 hover:bg-primary/10">
                    <FaPhoneAlt className="text-xs shrink-0" />
                    <span>+91 94446 07869</span>
                  </div>
                  <a 
                    href="mailto:smasc.edu@gmail.com" 
                    className="px-3.5 py-1.5 bg-primary/5 text-primary border border-primary/10 rounded-full flex items-center gap-2 font-bold transition-all duration-200 hover:bg-primary/10 hover:border-primary/20"
                  >
                    <FaEnvelope className="text-xs shrink-0" />
                    <span>smasc.edu@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Form block */}
              <div className="w-full">
                <ContactForm />
              </div>
            </ScrollReveal>

            {/* Right Column: Google Map Card (5 Columns) */}
            <ScrollReveal className="lg:col-span-5 bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-[0_10px_35px_rgba(0,28,69,0.02)] min-h-[350px] lg:h-[460px] relative">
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
            </ScrollReveal>

          </div>
        </div>
      </section>
    </main>
  );
}

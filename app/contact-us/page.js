import Link from "next/link";
import Image from "next/image";
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaBuilding, 
  FaGlobe, 
  FaUserGraduate 
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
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
      {/* ══ HERO BANNER ══ matches standard h-[60vh] for utility subpages */}
      <section className="relative h-[60vh] min-h-[400px] max-h-[600px] flex items-stretch overflow-hidden">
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

      {/* ══ SECTION 1: QUICK CONTACT CARDS ══ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            
            {/* Card 1: Phone */}
            <ScrollReveal delay={100} className="w-full">
              <div className="bg-white border border-slate-100 rounded-[28px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,28,69,0.07)] hover:border-slate-200/80 transition-all duration-300 group flex flex-col items-center text-center h-full">
                <div className="w-14 h-14 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-xl transition-all duration-300 shrink-0 mb-5">
                  <FaPhoneAlt />
                </div>
                <h3 className="text-primary text-base font-extrabold uppercase mb-3" style={{ fontFamily: "var(--font-collegiate)" }}>
                  Phone Numbers
                </h3>
                <div className="space-y-2 text-slate-650 text-xs md:text-sm font-medium">
                  <p>044-24780769</p>
                  <p>044-24780869</p>
                  <div className="w-8 h-px bg-slate-200 mx-auto my-2" />
                  <p className="text-primary font-bold">+91 94446 07869</p>
                  <p className="text-primary font-bold">+91 94449 60769</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Email */}
            <ScrollReveal delay={200} className="w-full">
              <div className="bg-white border border-slate-100 rounded-[28px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,28,69,0.07)] hover:border-slate-200/80 transition-all duration-300 group flex flex-col items-center text-center h-full">
                <div className="w-14 h-14 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-xl transition-all duration-300 shrink-0 mb-5">
                  <FaEnvelope />
                </div>
                <h3 className="text-primary text-base font-extrabold uppercase mb-3" style={{ fontFamily: "var(--font-collegiate)" }}>
                  Email Addresses
                </h3>
                <div className="space-y-2 text-slate-650 text-xs md:text-sm font-medium">
                  <p className="hover:text-gold transition-colors break-all">
                    <a href="mailto:smasc.edu@gmail.com">smasc.edu@gmail.com</a>
                  </p>
                  <div className="w-8 h-px bg-slate-200 mx-auto my-2" />
                  <p className="hover:text-gold transition-colors break-all text-primary font-bold">
                    <a href="mailto:smasc_admission@smasc.edu.in">smasc_admission@smasc.edu.in</a>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 3: Location */}
            <ScrollReveal delay={300} className="w-full">
              <div className="bg-white border border-slate-100 rounded-[28px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,28,69,0.07)] hover:border-slate-200/80 transition-all duration-300 group flex flex-col items-center text-center h-full">
                <div className="w-14 h-14 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-xl transition-all duration-300 shrink-0 mb-5">
                  <FaMapMarkerAlt />
                </div>
                <h3 className="text-primary text-base font-extrabold uppercase mb-3" style={{ fontFamily: "var(--font-collegiate)" }}>
                  Campus Location
                </h3>
                <div className="space-y-2 text-slate-650 text-xs md:text-sm font-medium leading-relaxed">
                  <p>Sri Muthukumaran Arts And Science College</p>
                  <p>Indira Nagar, Chikkarayapuram,</p>
                  <p>Chennai, Tamil Nadu 600069</p>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* ══ SECTION 2: DUAL INFO & FORM SECTION ══ */}
      <section className="py-16 md:py-20 bg-primary relative overflow-hidden">
        {/* Subtle decorative background glow to make it rich */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none" />
        
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
          
          {/* Left Column: Detailed Contact Directory */}
          <div className="lg:col-span-7 space-y-10">
            <ScrollReveal className="space-y-4">
              <h2 className="text-white text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Get In Touch With Us
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full" />
              <p className="text-slate-200 text-xs md:text-sm leading-relaxed">
                Connect with our administration teams, registration coordinators, and institutional managers using our direct office lines listed below.
              </p>
            </ScrollReveal>

            {/* College Block */}
            <ScrollReveal className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center text-base shrink-0">
                  <FaUserGraduate />
                </div>
                <h3 className="text-primary text-base font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                  College Administration
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs md:text-sm">
                <div className="space-y-2">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>College Campus Address</div>
                  <a 
                    href="https://maps.app.goo.gl/K4TvAZNmFc1N4dHt9" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-slate-700 font-semibold hover:text-gold transition-colors block leading-relaxed"
                  >
                    Sri Muthukumaran Arts And Science College<br/>
                    Indira Nagar, Chikkarayapuram,<br/>
                    Chennai, Tamil Nadu 600069
                  </a>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Phone Numbers</div>
                    <div className="text-slate-700 font-semibold space-y-1">
                      <p>044-24780769</p>
                      <p>044-24780869</p>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Mobile Support</div>
                    <div className="text-slate-700 font-semibold space-y-1">
                      <p>+91 94446 07869</p>
                      <p>+91 94449 60769</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Trust Block */}
            <ScrollReveal className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center text-base shrink-0">
                  <FaBuilding />
                </div>
                <h3 className="text-primary text-base font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                  Run By – Educational Trust
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs md:text-sm">
                <div className="space-y-2">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Trust Head Office</div>
                  <a 
                    href="https://maps.app.goo.gl/K4TvAZNmFc1N4dHt9" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-slate-700 font-semibold hover:text-gold transition-colors block leading-relaxed"
                  >
                    Sri Muthukumaran Educational Trust<br/>
                    Indira Nagar, Chikkarayapuram,<br/>
                    Chennai, Tamil Nadu 600069
                  </a>
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Trust Office Lines</div>
                  <div className="text-slate-700 font-semibold space-y-1">
                    <p>044-23662422</p>
                    <p>044-23662399</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Admission Enquiry Form */}
          <div className="lg:col-span-5 w-full flex justify-center sticky top-28">
            <ScrollReveal className="w-full">
              <EnrollmentShortForm />
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* ══ SECTION 3: FULL WIDTH GOOGLE MAP EMBED ══ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          <ScrollReveal className="space-y-4 text-center">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Find Us On Google Maps
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xl mx-auto">
              Our campus is located in Chikkarayapuram near Mangadu, Chennai. Click on the map markers to trigger navigation routes.
            </p>
          </ScrollReveal>

          <ScrollReveal className="w-full h-[450px] rounded-[36px] overflow-hidden border border-slate-150/80 shadow-[0_15px_40px_rgba(0,0,0,0.04)] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3870717282875!2d80.09849507567702!3d13.010972287307842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52601955555555%3A0xc3b83980df96de5b!2sSri%20Muthukumaran%20Arts%20and%20Science%20College!5e0!3m2!1sen!2sin!4v1716942000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sri Muthukumaran Arts and Science College Map Location"
              className="absolute inset-0"
            />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

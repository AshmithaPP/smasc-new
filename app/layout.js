import { Montserrat } from "next/font/google";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import StickyContactBar from "../components/ui/StickyContactBar";
import "./globals.css";

const montserrat = Montserrat({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata = {
  metadataBase: new URL("https://smasc.edu.in"),
  title: "Sri Muthukumaran Arts and Science College (SMASC) | Chennai",
  description: "Sri Muthukumaran Arts and Science College (SMASC), Chikkarayapuram, Near Mangadu, Chennai - 600069. Affiliated to University of Madras. Top Arts & Science College in Chennai.",
  openGraph: {
    title: "Sri Muthukumaran Arts and Science College (SMASC) | Chennai",
    description: "Sri Muthukumaran Arts and Science College (SMASC), Chikkarayapuram, Near Mangadu, Chennai - 600069. Affiliated to University of Madras. Top Arts & Science College in Chennai.",
    url: "https://smasc.edu.in",
    siteName: "SMASC",
    images: [
      {
        url: "/images/logo/smasc-logo.png",
        width: 800,
        height: 600,
        alt: "SMASC Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://smasc.edu.in",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0F172A]" style={{ fontFamily: "var(--font-montserrat)" }}>
        <Navbar />
        <StickyContactBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

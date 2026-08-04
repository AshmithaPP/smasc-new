import { Lato, Poppins, Montserrat, Graduate, Bebas_Neue } from "next/font/google";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./globals.css";

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const graduate = Graduate({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-graduate",
});

const bebasNeue = Bebas_Neue({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-bebas-neue",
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
      className={`${lato.variable} ${poppins.variable} ${montserrat.variable} ${graduate.variable} ${bebasNeue.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0F172A]" style={{ fontFamily: "var(--font-sans)" }}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary, #001C45)",
          dark: "var(--color-navy-dark, #003c57)",
        },
        gold: {
          DEFAULT: "var(--color-gold, #f6d12e)",
          hover: "var(--color-gold-hover, #e0bc20)",
        },
        cream: "var(--color-cream, #f8fafc)",
        beige: "var(--color-beige, #efe6ce)",
        "ink-soft": "var(--color-ink-soft, #6b5952)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        ui: ["var(--font-ui)", "sans-serif"],
        collegiate: ["var(--font-collegiate)", "Georgia", "serif"],
        bebas: ["var(--font-bebas)", "sans-serif"],
      },
    },
  },
  plugins: [],
}

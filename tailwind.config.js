/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Mirrors src/branding.config.ts — change there to rebrand.
        brand: "#FF5A1F",
        brandsoft: "#EEF0FF",
        ink: "#141414",
        subtle: "#6B6B76",
        line: "#E7E7EE",
        canvas: "#F6F7FB",
        ok: "#1E8A5F",
        warn: "#B45309",
      },
      borderRadius: { tile: "14px", pill: "999px" },
    },
  },
  plugins: [],
};

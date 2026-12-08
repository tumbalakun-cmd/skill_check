/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,html}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        surface: "#FDF9F1",
        "surface-dim": "#DDDAD2",
        "surface-bright": "#FDF9F1",
        "surface-lowest": "#FFFFFF",
        "surface-low": "#F7F3EB",
        "surface-container": "#F1EDE6",
        "surface-high": "#ECE8E0",
        "surface-highest": "#E6E2DB",
        "surface-variant": "#E6E2DB",
        "surface-tint": "#5F5E5D",
        "surface-inverse": "#31302B",

        ink: "#1C1C17",
        "ink-muted": "#464742",
        "ink-inverse": "#F4F0E9",
        "ink-on-dark": "#FFFFFF",

        border: "#767872",
        "border-subtle": "#C7C7C0",

        primary: "#000000",
        "primary-dark": "#1C1C1A",
        "primary-soft": "#E5E2E0",
        "primary-muted": "#C9C6C4",
        "primary-text": "#858382",
        "primary-text-muted": "#474745",

        secondary: "#396660",
        "secondary-soft": "#B9E9E1",
        "secondary-mint": "#BCECE4",
        "secondary-muted": "#A0D0C8",
        "secondary-text": "#3D6B64",
        "secondary-deep": "#00201D",
        "secondary-dark": "#1F4E48",

        tertiary: "#000000",
        "tertiary-dark": "#2F1500",
        "tertiary-peach": "#FFDCC3",
        "tertiary-warm": "#FFB77D",
        "tertiary-amber": "#C76C00",
        "tertiary-brown": "#6E3900",

        error: "#BA1A1A",
        "error-soft": "#FFDAD6",
        "error-dark": "#93000A",

        background: "#FDF9F1",
        canvas: "#F7F5F0",
        charcoal: "#141413",
        slate: "#706E68",
        ochre: "#D97706",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
      spacing: {
        gutter: "1rem",
        "gutter-mobile": "0.75rem",
        "margin-custom": "1.5rem",
        "margin-mobile": "1.25rem",
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-xl": "2.25rem",
      },
      boxShadow: {
        sheet: "0 12px 32px -4px rgba(20, 20, 19, 0.06)",
      },
    },
  },
  plugins: [],
};
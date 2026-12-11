/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#5a430f",
              "surface-container-high": "#ebe8e1",
              "primary-fixed-dim": "#b9c5f1",
              "on-tertiary-container": "#8a8577",
              "error": "#ba1a1a",
              "on-primary-fixed-variant": "#39466a",
              "surface-dim": "#dcdad3",
              "surface-variant": "#e5e2db",
              "surface-container": "#f0eee7",
              "on-primary": "#ffffff",
              "inverse-primary": "#b9c5f1",
              "tertiary-fixed": "#e9e2d2",
              "tertiary": "#030200",
              "surface-container-lowest": "#ffffff",
              "on-tertiary-fixed": "#1e1c12",
              "error-container": "#ffdad6",
              "surface-container-low": "#f6f3ec",
              "inverse-on-surface": "#f3f0e9",
              "tertiary-container": "#1f1d13",
              "secondary": "#735b25",
              "primary": "#00020d",
              "background": "#fcf9f2",
              "on-secondary-container": "#785f29",
              "surface": "#fcf9f2",
              "on-secondary-fixed": "#261a00",
              "secondary-fixed": "#ffdea0",
              "surface-container-highest": "#e5e2db",
              "on-tertiary-fixed-variant": "#4a473b",
              "surface-bright": "#fcf9f2",
              "on-primary-fixed": "#0c1a3c",
              "tertiary-fixed-dim": "#ccc6b7",
              "on-surface": "#1c1c18",
              "primary-container": "#0d1b3d",
              "on-error-container": "#93000a",
              "outline": "#76767f",
              "inverse-surface": "#31312c",
              "on-surface-variant": "#45464e",
              "primary-fixed": "#dae1ff",
              "secondary-fixed-dim": "#e3c282",
              "surface-tint": "#515d83",
              "on-primary-container": "#7784ac",
              "secondary-container": "#fedb99",
              "on-error": "#ffffff",
              "on-tertiary": "#ffffff",
              "outline-variant": "#c6c6cf",
              "on-background": "#1c1c18"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "fontFamily": {
              "headline": ["Noto Serif"],
              "body": ["Manrope"],
              "label": ["Manrope"]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}

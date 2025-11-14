/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "color-background-brand-default":
          "var(--color-background-brand-default)",
        "color-background-default-default":
          "var(--color-background-default-default)",
        "color-border-brand-default": "var(--color-border-brand-default)",
        "color-border-default-default": "var(--color-border-default-default)",
        "color-primitives-brand-900": "var(--color-primitives-brand-900)",
        "color-primitives-gray-600": "var(--color-primitives-gray-600)",
        "color-primitives-white-500": "var(--color-primitives-white-500)",
        "color-text-default-default": "var(--color-text-default-default)",
        "color-text-default-secondary": "var(--color-text-default-secondary)",
      },
      fontFamily: {
        "body-base": "var(--body-base-font-family)",
        heading: "var(--heading-font-family)",
        "single-line-body-base": "var(--single-line-body-base-font-family)",
      },
    },
  },
  plugins: [],
};

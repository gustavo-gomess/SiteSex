/** Tema da loja. As cores "v-*" mudam conforme a vitrine aberta (veja src/lib/tema.ts). */
const v = (nome) => `rgb(var(--v-${nome}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        v: {
          bg: v("bg"),
          card: v("card"),
          soft: v("soft"),
          ink: v("ink"),
          muted: v("muted"),
          acc: v("acc"),
          acc2: v("acc2"),
          on: v("on"),
        },
        zap: { 500: "#1FA855", 600: "#178A45" },
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
        v: ["var(--v-display)", "Georgia", "serif"],
      },
      keyframes: {
        bubble: {
          "0%": { opacity: "0", transform: "translateY(0) scale(.6)" },
          "15%": { opacity: ".7" },
          "100%": { opacity: "0", transform: "translateY(-110vh) scale(1.1)" },
        },
        drift: {
          "0%,100%": { transform: "translate(0) scale(1)" },
          "33%": { transform: "translate(6%,-8%) scale(1.15)" },
          "66%": { transform: "translate(-5%,6%) scale(.92)" },
        },
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        kenburns: { "0%": { transform: "scale(1.02)" }, "100%": { transform: "scale(1.12)" } },
        marquee: { "0%": { transform: "translate(0)" }, "100%": { transform: "translate(-50%)" } },
        pop: { "0%": { transform: "scale(1)" }, "40%": { transform: "scale(1.35)" }, "100%": { transform: "scale(1)" } },
        rise: {
          "0%": { opacity: "0", transform: "translateY(105%)" },
          "100%": { opacity: "1", transform: "none" },
        },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        slideIn: { "0%": { transform: "translate(100%)" }, "100%": { transform: "none" } },
        slideLeft: { "0%": { transform: "translate(-100%)" }, "100%": { transform: "none" } },
        slideUp: { "0%": { transform: "translateY(100%)" }, "100%": { transform: "none" } },
        twinkle: {
          "0%,100%": { opacity: "0", transform: "scale(.4)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        typing: { "0%,80%,100%": { opacity: ".25" }, "40%": { opacity: "1" } },
      },
      animation: {
        bubble: "bubble 14s linear infinite",
        drift: "drift 18s ease-in-out infinite",
        fadeIn: "fadeIn .25s both",
        fadeUp: "fadeUp .5s both",
        float: "float 6s ease-in-out infinite",
        kenburns: "kenburns 14s ease-in-out infinite alternate",
        marquee: "marquee 30s linear infinite",
        pop: "pop .4s",
        rise: "rise .9s cubic-bezier(.2,.8,.2,1) both",
        shimmer: "shimmer 3.5s linear infinite",
        slideIn: "slideIn .32s cubic-bezier(.2,.8,.2,1) both",
        slideLeft: "slideLeft .32s cubic-bezier(.2,.8,.2,1) both",
        slideUp: "slideUp .32s cubic-bezier(.2,.8,.2,1) both",
        twinkle: "twinkle 3s ease-in-out infinite",
        typing: "typing 1.2s infinite",
      },
    },
  },
  plugins: [],
};

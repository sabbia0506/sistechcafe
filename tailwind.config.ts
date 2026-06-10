import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: { main:"#FF74B1", light:"#FF9ECB", dark:"#E8559A", soft:"#FFF0F6", cream:"#FFF5F9" },
        dark: { nav:"#333333" },
        gray: { bg:"#F7F7F7" },
      },
      fontFamily: { poppins:["var(--font-poppins)","sans-serif"] },
      keyframes: {
        "fade-in-up": { "0%":{opacity:"0",transform:"translateY(30px)"}, "100%":{opacity:"1",transform:"translateY(0)"} },
        shimmer: { "0%":{backgroundPosition:"-200% center"}, "100%":{backgroundPosition:"200% center"} },
        "slide-in-right": { "0%":{transform:"translateX(100%)"}, "100%":{transform:"translateX(0)"} },
        "bounce-soft": { "0%,100%":{transform:"translateY(0)"}, "50%":{transform:"translateY(-6px)"} },
        pulse_glow: { "0%,100%":{boxShadow:"0 0 8px rgba(255,116,177,0.4)"}, "50%":{boxShadow:"0 0 24px rgba(255,116,177,0.6)"} },
        float: { "0%,100%":{transform:"translateY(0) rotate(0deg)"}, "50%":{transform:"translateY(-12px) rotate(3deg)"} },
        "blob-move": { "0%,100%":{borderRadius:"60% 40% 30% 70%/60% 30% 70% 40%"}, "50%":{borderRadius:"30% 60% 70% 40%/50% 60% 30% 60%"} },
        "scale-in": { "0%":{transform:"scale(0.8)",opacity:"0"}, "100%":{transform:"scale(1)",opacity:"1"} },
        "slide-up": { "0%":{transform:"translateY(100%)",opacity:"0"}, "100%":{transform:"translateY(0)",opacity:"1"} },
        spin_slow: { "0%":{transform:"rotate(0deg)"}, "100%":{transform:"rotate(360deg)"} },
      },
      animation: {
        "fade-in-up":"fade-in-up 0.6s ease-out forwards", shimmer:"shimmer 3s ease-in-out infinite",
        "slide-in-right":"slide-in-right 0.3s ease-out", "bounce-soft":"bounce-soft 2s ease-in-out infinite",
        pulse_glow:"pulse_glow 2s ease-in-out infinite", float:"float 4s ease-in-out infinite",
        "blob-move":"blob-move 8s ease-in-out infinite", "scale-in":"scale-in 0.5s ease-out forwards",
        "slide-up":"slide-up 0.6s ease-out forwards", spin_slow:"spin_slow 12s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;

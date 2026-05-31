import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        neue: ['var(--font-neue)', 'sans-serif'],
        dm: ['var(--font-dm)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        persian: {
          DEFAULT: '#26187D',
          light: '#3420a8',
          glow: 'rgba(38,24,125,0.3)',
        },
        ghost: {
          DEFAULT: '#F6F7FF',
          dim: '#c8cae8',
          muted: '#7b7da8',
        },
        surface: {
          DEFAULT: '#111118',
          elevated: '#16161f',
        },
        bg: '#0a0a0f',
        border: {
          subtle: '#1e1e2e',
          active: '#26187D',
        },
        success: '#1D9E75',
        error: '#e53e3e',
        warning: '#BA7517',
        overlay: 'rgba(38,24,125,0.15)',
      },
      boxShadow: {
        'persian-glow': '0 0 40px rgba(38,24,125,0.3)',
        'ghost-glow': '0 0 20px rgba(246,247,255,0.05)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0a0a0f 0%, #1a1040 50%, #0a0a0f 100%)',
        'card-gradient': 'linear-gradient(145deg, #16161f, #111118)',
        'button-gradient': 'linear-gradient(135deg, #26187D, #3420a8)',
      },
    },
  },
  plugins: [],
};
export default config;

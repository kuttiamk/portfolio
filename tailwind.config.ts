import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-fira-code)', 'monospace'],
      },
      colors: {
        navy: {
          base: '#0f172a',
          light: '#1e293b',
        },
        slate: {
          base: '#94a3b8',
          dark: '#64748b'
        },
        devops: '#3b82f6',
        observability: '#10b981'
      }
    },
  },
  plugins: [],
};
export default config;

// Tailwind v4: most configuration is in globals.css via @theme.
// This file is kept minimal — only used if needed for Tailwind v4 plugins.
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
};

export default config;

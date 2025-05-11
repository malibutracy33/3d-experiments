// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    // Add other paths if you have them, e.g., './src/pages/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      // Your theme extensions here
    },
  },
  plugins: [
    // Any Tailwind plugins you might use
  ],
} satisfies Config; // `satisfies Config` provides type checking from Tailwind.

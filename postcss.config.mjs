/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {}, // For Tailwind CSS v4, this is the correct plugin.
    autoprefixer: {}, // Autoprefixer is still useful.
  },
};

export default config;

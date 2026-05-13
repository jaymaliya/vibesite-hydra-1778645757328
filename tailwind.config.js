module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A7EA4',
        secondary: '#40E0D0',
        accent: '#FF6B6B',
        background: '#F8FAFB',
        text: '#1A1A1A',
        muted: '#A8B8C4'
      },
      fontFamily: {
        heading: ['var(--font-poppins)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif']
      }
    }
  },
  plugins: []
};
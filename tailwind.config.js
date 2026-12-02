export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#0A0F1F', ink2: '#121933', paper: '#F4F6FB', line: '#E2E6F0', muted: '#5B647A', cobalt: { DEFAULT: '#2F5BFF', soft: '#E6ECFF', dark: '#1F43D6' } },
    fontFamily: { display: ['Sora', 'system-ui', 'sans-serif'], sans: ['"DM Sans"', 'system-ui', 'sans-serif'] },
  } },
}

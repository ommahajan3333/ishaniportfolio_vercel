/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Every colour is a CSS variable, so the light / dark switch is one attribute on <html>.
      // Values live in src/styles/globals.css.
      colors: {
        paper: v('paper'), // page background: warm white / coffee black
        ink: v('ink'), // text and figures
        graphite: v('graphite'), // secondary text
        rule: v('rule'), // dividers
        accent: { DEFAULT: v('accent'), ink: v('accent-ink') }, // amber, the main character; `ink` is the text-safe shade
        second: v('second'), // yellow, hover and highlight
        'on-accent': v('on-accent'), // text on amber
        footer: v('footer'),
        cream: '#FAF6EF', // fixed: text on the footer in both themes
      },
      fontFamily: {
        sans: ['Jost', 'Futura', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

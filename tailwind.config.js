module.exports = {
  future: {},
  purge: [
    './src/**/*.{js,jsx}',
    './src/**/**/*.{js,jsx}',
    './src/**/**/**/*.{js,jsx}',
    './src/**/**/**/**/*.{js,jsx}',
  ],
  theme: {

    fontSize: {
      'xs': '.75rem',
      'sm': '.875rem',
      'tiny': '.875rem',
       'base': '.94rem',
       'lg': '1.125rem',
       'xl': '1.25rem',
       '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
       '5xl': '3rem',
       '6xl': '4rem',
      '7xl': '5rem',
     },
    extend: {
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary': '#003470',
        'secondary': '#1ab3f1',
        'customBlue': '#102A74',
      },
    },
  },
  variants: {},
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/forms'),
  ],
}
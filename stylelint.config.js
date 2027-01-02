/** Keeps the design in the tokens: a rule may use a token, but not make up a value of its own. */
export default {
  extends: 'stylelint-config-recommended',
  plugins: ['stylelint-declaration-strict-value'],
  // The hidden themes are drawings more than interfaces, and have their own tokens in shared.css
  ignoreFiles: ['dist/**', 'public/**', 'src/themes/hidden/**'],
  rules: {
    'scale-unlimited/declaration-strict-value': [
      ['/color$/', 'fill', 'stroke', 'font-family', 'font-size'],
      {
        ignoreValues: [
          'inherit',
          'initial',
          'unset',
          'none',
          'transparent',
          'currentColor',
          // The colors that the visitor has chosen in high contrast
          'Canvas',
          'CanvasText',
          'LinkText',
          'ButtonText',
          'Highlight',
          // Relative to the text around it
          '/^[\\d.]+(em|%)$/',
          '/^clamp\\(/',
          '/var\\(--/',
        ],
      },
    ],
    'declaration-property-value-disallowed-list': [
      {
        // Colors are only written out where a token is made
        '/^(?!--)/': ['/#[0-9a-f]{3,8}\\b/i', '/rgba?\\(/', '/hsla?\\(/'],
        'z-index': ['/^\\d{2,}$/'],
        font: ['/\\dpx/'],
      },
      { message: 'Use a token from design-tokens.css, dark.css or light.css' },
    ],
    // The themes change what the components look like, so rules for the same thing are in several files
    'no-descending-specificity': null,
    'no-duplicate-selectors': null,
  },
}

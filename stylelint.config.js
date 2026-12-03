export default {
  extends: [
    '@mouse_484/stylelint-config',
  ],
  overrides: [
    {
      files: ['**/*.astro'],
      rules: {
        'selector-pseudo-class-no-unknown': [
          true,
          {
            ignorePseudoClasses: ['global'],
          },
        ],
      },
    },
  ],
  ignoreFiles: ['src/components/markdown/node/Code.astro'],
}

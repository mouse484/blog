import { mouse } from '@mouse_484/eslint-config'

// eslint-disable-next-line unicorn/no-top-level-side-effects -- The framework loads this config via its factory.
export default mouse({
  formatters: true,
  astro: true,
  typescript: {
    tsconfigPath: 'tsconfig.json',
  },
}, {
  rules: {
    'unicorn/filename-case': [
      'error',
      {
        ignore: ['src'],
      },
    ],
  },
}, {
  // Published Markdown examples need not follow the app's code style.
  files: ['src/data/blog/**/*.md/**/*'],
  rules: {
    'antfu/reasonable-newline': 'off',
    'unicorn/no-top-level-side-effects': 'off',
    'unicorn/single-line-block-comment-style': 'off',
  },
})

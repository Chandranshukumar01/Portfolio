const js = require('@eslint/js');
const react = require('eslint-plugin-react');
const reactHooks = require('eslint-plugin-react-hooks');
const jsxA11y = require('eslint-plugin-jsx-a11y');
const globals = require('globals');

module.exports = [
  {
    ignores: [
      'node_modules/**',
      'build/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
      '.lighthouseci/**',
      'lh-artifacts/**',
      '.cache/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
        ...globals.jest,
        posthog: 'readonly',
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
    },
  },
  {
    files: [
      'src/components/ui/**/*.{js,jsx}',
      'src/components/icons/**/*.{js,jsx}',
      'src/components/__tests__/**/*.{js,jsx}',
      'src/pages/__tests__/**/*.{js,jsx}',
      'src/__mocks__/**/*.{js,jsx}',
      'src/utils/testUtils.jsx',
    ],
    rules: {
      'react/prop-types': 'off',
    },
  },
  {
    files: ['src/components/SkillsGalaxy.jsx', 'src/components/NebulaShader.jsx'],
    rules: {
      'react/no-unknown-property': 'off',
    },
  },
];

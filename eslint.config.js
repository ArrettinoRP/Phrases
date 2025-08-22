import storybook from "eslint-plugin-storybook";
import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier';
import { globalIgnores } from 'eslint/config';

export default [
  ...tseslint.config([
    globalIgnores(['dist', "coverage/**"]),
    {
      files: ['**/*.{ts,tsx}'],
      extends: [
        js.configs.recommended,
        tseslint.configs.recommended,
        reactHooks.configs['recommended-latest'],
        reactRefresh.configs.vite,
      ],
      plugins: {
        react,
        'jsx-a11y': jsxA11y,
        prettier,
      },
      languageOptions: {
        ecmaVersion: 2020,
        globals: globals.browser,
      },
      settings: {
        react: { version: 'detect' },
      },
      rules: {
        'prettier/prettier': ['error', { endOfLine: 'auto' }],
        'react/react-in-jsx-scope': 'off',
        'jsx-a11y/alt-text': 'warn',
        'jsx-a11y/anchor-is-valid': 'warn',
      },
    },
  ]),
  ...storybook.configs['flat/recommended'],
];

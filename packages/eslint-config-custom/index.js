import { FlatCompat } from '@eslint/eslintrc';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import reactJsxRuntime from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import path from 'path';
import tseslint from 'typescript-eslint';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirnamecustom = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirnamecustom,
});

export default tseslint.config({
  files: ['**/*.ts', '**/*.tsx'],
  ignores: ['**/*.js'],
  languageOptions: {
    ...jsxA11y.flatConfigs.recommended.languageOptions,
    ecmaVersion: 'latest',
    sourceType: 'module',
    globals: {
      browser: true,
      es2021: true,
    },
    parserOptions: {
      project: './tsconfig.json',
    },
  },
  extends: [tseslint.configs.recommended, jsxA11y.flatConfigs.recommended, eslintPluginPrettierRecommended],
  plugins: {
    '@next/next': compat.plugins('@next/eslint-plugin-next'),
    react: reactJsxRuntime,
    'react-hooks': reactHooks,
  },
  rules: {
    '@next/next/no-html-link-for-pages': 'off',
    '@typescript-eslint/ban-ts-comment': 'off',
    '@typescript-eslint/restrict-plus-operands': 'off',
    '@typescript-eslint/triple-slash-reference': 'off',
    'class-methods-use-this': 'off',
    'import/extensions': 'off',
    'import/no-extraneous-dependencies': 'off',
    'import/prefer-default-export': 'off',
    'jsx-a11y/anchor-is-valid': 'off',
    'no-async-promise-executor': 'off',
    'no-console': 'warn',
    'no-param-reassign': 'off',
    'no-restricted-exports': 'off',
    'react/function-component-definition': [
      'error',
      {
        namedComponents: ['function-declaration', 'arrow-function'],
        unnamedComponents: 'arrow-function',
      },
    ],
    'react/jsx-key': 'error',
    'react/jsx-props-no-spreading': 'off',
    'react/no-unstable-nested-components': 'off',
    'react/prop-types': 'off',
    'react/require-default-props': 'off',
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
});

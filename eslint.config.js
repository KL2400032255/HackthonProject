// eslint.config.js
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import react from 'eslint-plugin-react';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    ignores: ['dist', 'node_modules'],
  },

  {
    files: ['**/*.{js,jsx}'],

    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },

    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },

    // base + React/Hook/Refresh presets
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...reactRefresh.configs.vite.rules,

      // your custom tweaks
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^[A-Z_]', // e.g. JSX components, constants
          argsIgnorePattern: '^_',      // ignore unused args like (_req, _res)
        },
      ],
      'react/react-in-jsx-scope': 'off', // not needed for React 17+
      'react/jsx-uses-react': 'off',
    },

    settings: {
      react: {
        version: 'detect',
      },
    },
  },
]);

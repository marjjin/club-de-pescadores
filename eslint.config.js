import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'
import { architectureRule } from './scripts/eslint/architecture.mjs'

export default defineConfig([
  globalIgnores([
    'dist',
    'dist-ssr',
    'coverage',
    'playwright-report',
    'test-results',
    '.wrangler',
  ]),
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['supabase/functions/**'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/**/*.test.{ts,tsx}', 'src/test/**'],
    plugins: { architecture: { rules: { boundaries: architectureRule } } },
    rules: { 'architecture/boundaries': 'error' },
  },
  {
    files: [
      'scripts/**/*.mjs',
      'supabase/functions/**/*.mjs',
      '*.config.js',
      'api/**/*.js',
      'src/shared/seo/*.mjs',
    ],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    // Cloudflare Pages Functions run on Workers: web APIs, no Node built-ins.
    files: ['server/**/*.mjs', 'functions/**/*.js'],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: { ...globals.serviceworker, console: 'readonly' },
    },
  },
  {
    files: ['server/**/*.test.mjs'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['supabase/functions/**/*.ts'],
    extends: [js.configs.recommended],
    languageOptions: { globals: { Deno: 'readonly' } },
  },
])

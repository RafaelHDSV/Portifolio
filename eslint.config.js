import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    // ESLint 8 ignorava dotfolders (.ai, .claude, .cursor, .opencode, ...); o flat config nao.
    ignores: ['.*/**', 'dist', 'vendor', 'public', 'playwright-report', 'test-results']
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite()
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser
    },
    rules: {
      // Regra do React Compiler (react-hooks 7), que este projeto nao usa. Os efeitos que
      // disparam setState (Card, CustomCursor, hooks de projetos) sao intencionais.
      'react-hooks/set-state-in-effect': 'off'
    }
  }
)

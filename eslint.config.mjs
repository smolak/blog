import js from '@eslint/js'
import tsEslint from '@typescript-eslint/eslint-plugin'
import nextVitals from 'eslint-config-next/core-web-vitals'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import globals from 'globals'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const eslintConfig = [
  {
    ignores: [
      '.next/',
      '.contentlayer/',
      '.yarn/',
      'public/',
      'next-env.d.ts',
      'next.config.js',
      'tailwind.config.js',
    ],
  },
  js.configs.recommended,
  ...tsEslint.configs['flat/recommended'],
  ...nextVitals,
  // eslint-config-next already registers the jsx-a11y plugin, so only its rules are needed here
  { rules: jsxA11y.flatConfigs.recommended.rules },
  prettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.amd,
        ...globals.node,
      },

      parserOptions: {
        project: true,
        tsconfigRootDir: __dirname,
      },
    },

    rules: {
      'prettier/prettier': 'error',
      'react/react-in-jsx-scope': 'off',

      'jsx-a11y/anchor-is-valid': [
        'error',
        {
          components: ['Link'],
          specialLink: ['hrefLeft', 'hrefRight'],
          aspects: ['invalidHref', 'preferButton'],
        },
      ],
      'react/prop-types': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'react/no-unescaped-entities': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
    },
  },
]

export default eslintConfig

import { defineConfig, globalIgnores } from 'eslint/config'

import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

import tseslint from 'typescript-eslint'
import unicorn from 'eslint-plugin-unicorn'
import unusedImports from 'eslint-plugin-unused-imports';
// import importPlugin from 'eslint-plugin-import'
// import simpleImportSort from 'eslint-plugin-simple-import-sort'

const eslintConfig = defineConfig([
  // Next.js Core Web Vitals
  ...nextVitals,

  // TypeScript (parser + базовые правила)
  ...nextTs,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{ts,tsx,js,jsx}'],

    plugins: {
      unicorn,
      // import: importPlugin,
      // 'simple-import-sort': simpleImportSort
      'unused-imports': unusedImports,
    },

    rules: {
      /* ===== Base ===== */
      'no-console': 'warn',
      curly: 'error',

      /* ===== TypeScript ===== */
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',

      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^_',
          argsIgnorePattern: '^_'
        }
      ],

      /* ===== Unicorn ===== */
      'unicorn/prevent-abbreviations': 'off',
      'unicorn/filename-case': 'off',
      'unicorn/prefer-module': 'off',
      'unicorn/no-null': 'off',
      'unicorn/no-useless-undefined': 'off',
      'unicorn/consistent-function-scoping': 'off',

      /* ===== Imports ===== */
      // 'import/order': 'off',
      // 'import/first': 'error',
      // 'import/newline-after-import': 'error',

      // 'simple-import-sort/imports': 'error',
      // 'simple-import-sort/exports': 'error',

      /* ===== Restrictions ===== */
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ImportDeclaration[source.value="lodash"]',
          message: 'Do not import huge vanilla lodash. Use lodash-es'
        }
      ]
    }
  },

  prettier,

  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

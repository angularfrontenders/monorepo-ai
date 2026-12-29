import { FlatCompat } from '@eslint/eslintrc';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import js from '@eslint/js';
import angularEslintPlugin from '@angular-eslint/eslint-plugin';
import nx from '@nx/eslint-plugin';

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
  recommendedConfig: js.configs.recommended
});

export default [
  ...nx.configs['flat/base'],
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    ignores: ['**/karma.conf.js'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: '*',
              onlyDependOnLibsWithTags: ['*']
            }
          ]
        }
      ]
    }
  },
  ...nx.configs['flat/typescript'],
  ...compat
    .config({
      extends: ['plugin:prettier/recommended']
    })
    .map((config) => ({
      ...config,
      files: ['**/*.ts', '**/*.tsx'],
      plugins: {
        ...config.plugins,
        '@angular-eslint': angularEslintPlugin
      },
      rules: {
        ...config.rules,
        'no-extra-semi': 'off',
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': [
          'error',
          {
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_',
            caughtErrorsIgnorePattern: '^_'
          }
        ]
      }
    })),
  ...nx.configs['flat/typescript'],
  ...compat
    .config({
      extends: ['plugin:storybook/recommended']
    })
    .map((config) => ({
      ...config,
      files: ['**/*.stories.ts', '**/*.stories.tsx'],
      rules: {}
    })),
  ...nx.configs['flat/javascript'],
  {
    files: ['**/*.js', '**/*.jsx'],
    rules: {
      'no-extra-semi': 'off'
    }
  },
  ...compat
    .config({
      extends: ['plugin:prettier/recommended'],
      parser: '@angular-eslint/template-parser'
    })
    .map((config) => ({
      ...config,
      files: ['**/*.html'],
      rules: {
        ...config.rules,
        'prettier/prettier': [
          'error',
          {
            parser: 'angular'
          }
        ]
      }
    })),
  ...compat
    .config({
      extends: ['plugin:mdx/recommended'],
      settings: {
        'mdx/code-blocks': true
      }
    })
    .map((config) => ({
      ...config,
      files: ['**/*.mdx'],
      rules: {
        ...config.rules
      }
    })),
  {
    ignores: ['karma.conf.js', 'dist', '**/vitest.config.*.timestamp*']
  }
];

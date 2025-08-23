module.exports = {
    root: true,
    env: {
      browser: true,
      es2020: true,
      node: true,
    },
    extends: [
      'eslint:recommended',
      '@typescript-eslint/recommended',
      'prettier',
    ],
    ignorePatterns: ['dist', '.eslintrc.cjs', 'api/dist'],
    parser: '@typescript-eslint/parser',
    plugins: ['@typescript-eslint'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
    overrides: [
      {
        files: ['src/**/*.{ts,tsx}'],
        env: { browser: true },
        extends: [
          'eslint:recommended',
          '@typescript-eslint/recommended',
          'plugin:react/recommended',
          'plugin:react-hooks/recommended',
          'prettier',
        ],
        plugins: ['react-refresh'],
        rules: {
          'react-refresh/only-export-components': [
            'warn',
            { allowConstantExport: true },
          ],
          'react/react-in-jsx-scope': 'off',
        },
        settings: {
          react: {
            version: 'detect',
          },
        },
      },
      {
        files: ['api/**/*.ts'],
        env: { node: true },
        rules: {
          '@typescript-eslint/explicit-function-return-type': 'off',
        },
      },
    ],
  };
  
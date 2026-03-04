module.exports = {
  root: true,
  ignorePatterns: ['node_modules/', 'dist/', '.output/', '.nuxt/'],
  overrides: [
    {
      files: ['apps/web/**/*.vue'],
      parser: 'vue-eslint-parser',
      parserOptions: {
        parser: '@typescript-eslint/parser',
      },
      extends: [
        'plugin:vue/vue3-recommended',
        '@vue/typescript/recommended',
      ],
    },
    {
      files: ['apps/api/**/*.ts'],
      parser: '@typescript-eslint/parser',
      extends: [
        'eslint:recommended',
        '@typescript-eslint/recommended',
      ],
    },
  ],
};
module.exports = {
  root: true, // ensures this is the root ESLint config
  env: {
    node: true, // enables Node.js globals (require, module, etc.)
    es2022: true, // latest ECMAScript features
    jest: true // enables Jest testing globals (describe, it, expect)
  },
  parserOptions: {
    ecmaVersion: 'latest', // always the latest JS syntax
    sourceType: 'module' // use ES modules (import/export)
  },
  extends: [
    'eslint:recommended' // base recommended ESLint rules
  ],
  rules: {
    // Common best practices
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }], // allow `_req`, `_res` in Express
    'no-undef': 'error',
    'prefer-const': 'error',

    // Styling
    quotes: ['warn', 'single', { avoidEscape: true }],
    semi: ['warn', 'always'],
    'comma-dangle': ['warn', 'only-multiline'],

    // Node best practices
    'callback-return': 'warn',
    'handle-callback-err': 'warn'
  }
};

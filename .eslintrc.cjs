// JavaScript Standard Style
// https://standardjs.com/rules-ja
module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true
  },
  extends: ['standard', 'plugin:prettier/recommended'],
  globals: {
    googletag: true,
    ga: true
  },
  parserOptions: {
    sourceType: 'module',
    ecmaVersion: 'latest'
  },
  rules: {
    // Prettier のエラーをエラーとして扱う
    'prettier/prettier': 'error'
  }
};

// stylelint Rules
// https://stylelint.io/user-guide/rules/
// 日本語版
// https://gist.github.com/konitter/d86c16b13da4debf33555f8299270d3d

// stylelint-config-standard
// https://github.com/stylelint/stylelint-config-standard

// Stylelint Config Generator
// https://maximgatilin.github.io/stylelint-config/

module.exports = {
  plugins: ['stylelint-plugin-logical-css', 'stylelint-scss', 'stylelint-prettier'],
  extends: [
    // コーディング規約
    'stylelint-config-standard',
    'stylelint-config-standard-scss',
    // プロパティの並び順変更
    'stylelint-config-recess-order'
  ],
  rules: {
    'plugin/use-logical-properties-and-values': [
      true,
      {
        severity: 'warning',
        ignore: ['overflow-y', 'overflow-x']
      }
    ],
    "plugin/use-logical-units": [true, { "severity": "warning" }],
    'prettier/prettier': true,
    // Sass の @mixin エラー対策
    'at-rule-no-unknown': null,
    'scss/at-rule-no-unknown': true,
    'scss/at-rule-conditional-no-parentheses': null,
    // 透明度を数値かパーセンテージで指定（'number'|'percentage'）
    'alpha-value-notation': 'number',
    // @ルールの前に1行空けるか（'always'|'never'）
    'at-rule-empty-line-before': 'never',
    // url を引用符で囲むか（'always'|'never'）
    'function-url-quotes': 'never',
    // 詳細度の高いセレクタの後に詳細度の低いセレクタを禁止
    'no-descending-specificity': null,
    // セレクタの重複を禁止
    'no-duplicate-selectors': null,
    // セレクタの前に1行空けるか（'always'|'never'|'always-multi-line'|'never-multi-line'）
    'rule-empty-line-before': 'never-multi-line',
    // セレクタのパターンを指定
    'selector-class-pattern': null,
    // アイコンフォントの総称フォント未指定エラーを無効化
    'font-family-no-missing-generic-family-keyword': [
      true,
      {
        ignoreFontFamilies: ['icons']
      }
    ],
    // Dart Sass のビルトインモジュール、オリジナル関数、@useの名前空間（f,m,v）のエラー回避
    'function-no-unknown': [
      true,
      {
        ignoreFunctions: [
          '/^color\\..+/',
          '/^list\\..+/',
          '/^map\\..+/',
          '/^math\\..+/',
          '/^to-fixed\\..+/',
          '/^to-rem\\..+/',
          '/-/',
          '/^f\\..+/',
          '/^m\\..+/',
          '/^v\\..+/'
        ]
      }
    ],
    // 特定のプロパティからベンダープレフィックス値の無効化を除外
    'value-no-vendor-prefix': [
      true,
      {
        ignoreValues: ['box']
      }
    ]
  }
}

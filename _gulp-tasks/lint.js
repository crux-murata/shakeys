/*
 * JavaScriptの構文チェックと整形
 * HTMLの構文チェック
 */

import gulp from 'gulp';
import gulpEslint from 'gulp-eslint-new';
import gulpHtmlhint from 'gulp-htmlhint';
import gulpMode from 'gulp-mode';
import conf from './_config.js';
const mode = gulpMode({
  modes: ['fix', 'unfix'],
  default: 'unfix',
  verbose: false
});

/*
 * JavaScriptの構文チェックのみ
 * npx gulp eslint
 * JavaScriptの構文チェックと整形
 * npx gulp eslint --fix
 */
const eslint = () => {
  return gulp
    .src(conf.eslint.src)
    .pipe(gulpEslint({ useEslintrc: true }))
    .pipe(mode.fix(gulpEslint({ fix: true })))
    .pipe(gulpEslint.format())
    .pipe(mode.fix(gulp.dest(conf.eslint.dest)))
    .pipe(gulpEslint.failAfterError());
};

/*
 * HTMLの構文チェック
 * npx gulp htmlhint
 */
const htmlhint = () => {
  return gulp
    .src(conf.htmlhint.src)
    .pipe(gulpHtmlhint(conf.htmlhint.htmlhintrc))
    .pipe(gulpHtmlhint.reporter());
};
export { eslint, htmlhint };

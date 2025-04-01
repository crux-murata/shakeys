/*
 * Sassのコンパイル
 * ベンダープレフィックスの付与
 * ソースマップ出力
 */

import gulp from 'gulp';
import autoprefixer from 'autoprefixer';
import fileExists from 'file-exists';
import fs from 'fs';
import changedInPlace from 'gulp-changed-in-place';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import debug from 'gulp-debug';
import dependents from 'gulp-dependents';
import gulpif from 'gulp-if';
import notify from 'gulp-notify';
import plumber from 'gulp-plumber';
import postcss from 'gulp-postcss';
import sassGlob from 'gulp-sass-glob-use-forward';
import path from 'path';
import through2 from 'through2';
import conf from './_config.js';
const sass = gulpSass(dartSass);
// コンパイル関数
const compile = (isWatch) => {
  gulp
    .src(conf.sass.src, {
      sourcemaps: true
    })
    // エラーが起こっても停止させない
    .pipe(
      plumber({
        errorHandler: notify.onError('Error: <%= error.message %>')
      })
    )
    // ディレクトリ単位でのSassの@use、@forwardを可能にする
    .pipe(gulpif(isWatch, sassGlob()))
    // 変更されたファイルだけ処理
    .pipe(gulpif(isWatch, changedInPlace()))
    // ファイルが削除、追加されたときに依存関係を解決
    .pipe(gulpif(isWatch, dependents()))
    .pipe(
      gulpif(
        isWatch,
        through2.obj((file, enc, callback) => {
          const parentDirPath = path.dirname(file.path);
          const parentDirName = parentDirPath.match(/[^\\]+$/)[0];
          // 親ディレクトリ名に「_」を含み、親ディレクトリパスに「assets」を含まない
          if (parentDirName.match(/_/) && parentDirPath.match('assets')) {
            const faileName = parentDirName.slice(1);
            const sassFilePath = parentDirPath.replace(
              /[^\\]+$/,
              faileName + '.scss'
            );
            if (fileExists.sync(sassFilePath)) {
              file.path = sassFilePath;
            }
          }
          // 親ディレクトリパスに「assets」を含まない
          // base.scssのコンパイル
          else if (!parentDirPath.match('assets')) {
            file.path = conf.sass.baseScssPath;
          }
          file.contents = new Buffer.from(fs.readFileSync(file.path, 'utf8'));
          return callback(null, file);
        })
      )
    )
    // ディレクトリ単位でのSassの@use、@forwardを可能にする
    .pipe(sassGlob())
    // Sassのコンパイル
    .pipe(sass.sync(conf.sass.options).on('error', sass.logError))
    // ベンダープレフィックスの付与
    .pipe(postcss([autoprefixer(conf.sass.autoprefixer)]))
    .pipe(
      gulp.dest(conf.sass.dest, {
        sourcemaps: '.'
      })
    )
    .pipe(gulpif(isWatch, debug({ title: 'scss dest:', showCount: false })));
};

// 変更のあったSassファイルをコンパイル
const sassWatch = (done) => {
  compile(true);
  done();
};

// Sassファイル全てをコンパイル
const sassAll = (done) => {
  compile();
  done();
};
export { sassWatch, sassAll };

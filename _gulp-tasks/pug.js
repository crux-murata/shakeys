/*
 * Pugのコンパイル
 *
 * https://pugjs.org/api/getting-started.html
 */

import gulp from 'gulp';
import c from 'ansi-colors';
import cached from 'gulp-cached';
import changed from 'gulp-changed';
import data from 'gulp-data';
import log from 'fancy-log';
import fileExists from 'file-exists';
import gulpif from 'gulp-if';
import notify from 'gulp-notify';
import imageSize from 'image-size';
import path from 'path';
import plumber from 'gulp-plumber';
import gulpPug from 'gulp-pug';
import rename from 'gulp-rename';
import fs from 'fs';
import conf from './_config.js';

// コンパイル関数
const compile = (srcPath, destPath, isCached) => {
  gulp
    .src(srcPath)
    // エラーが出ても停止させない
    .pipe(
      plumber({
        errorHandler: notify.onError('Error: <%= error.message %>')
      })
    )
    // JSONデータをPug内で使えるようにする
    .pipe(
      data(function (file) {
        const data = {};
        const jsonDir = conf.pug.jsonDir;
        // JSONファイルがなければ処理を抜ける
        if (!fs.existsSync(jsonDir)) {
          return data;
        }
        const filePath = file.path.replace(/\\/g, '/');
        const fileName = filePath
          .split(conf.pug.srcDir)[1]
          .replace('.pug', `.${conf.ext.htmlExt}`);
        const jsonFiles = fs.readdirSync(jsonDir);
        data.documentRootPath = fileName.replace(
          `index.${conf.ext.htmlExt}`,
          ''
        );
        jsonFiles.forEach(function (jsonFile) {
          const json = JSON.parse(fs.readFileSync(jsonDir + jsonFile));
          let name = jsonFile.replace('.json', '');
          // キャメルケースに変換
          name = name.replace(/[-_](.)/g, (match) => match[1].toUpperCase());
          data[name] = json;
        });
        return data;
      })
    )
    // 画像の幅と高さを自動入力する関数をPug内で使えるようにする
    .pipe(
      data(function (file) {
        return {
          imageSize: (src) => {
            // imgタグのsrc属性のパスを基にファイルパスを生成
            const rootDirReg = new RegExp(`^.*${conf.dir.src}`);
            const pugDirReg = new RegExp(`${conf.pug.srcDir}`);
            const rootDir = file.dirname.match(rootDirReg)[0];
            const relativePath = path
              .resolve(file.dirname, src)
              .replace(/\\/g, '/')
              .replace(pugDirReg, `${conf.dir.src}`);
            const imagePath = src.startsWith('/')
              ? rootDir + src // /から始まるルート相対パスの場合
              : relativePath; // 相対パスの場合
            if (fileExists.sync(imagePath)) {
              return imageSize(imagePath);
            } else {
              log(c.red(`Image file not found '${src}'`));
              return { width: null, height: null };
            }
          }
        };
      })
    )
    // 変更されたhtmlだけ処理
    .pipe(
      gulpif(
        isCached,
        changed(conf.pug.dest, {
          extension: `.${conf.ext.htmlExt}`
        })
      )
    )
    // 変更されたpugだけ処理
    .pipe(gulpif(isCached, cached('pug')))
    // pugのコンパイル
    .pipe(gulpPug(conf.pug.options))
    // 変数「htmlExt」の値がhtmlじゃなければ置換する
    .pipe(
      gulpif(
        conf.ext.htmlExt !== 'html',
        rename({ extname: `.${conf.ext.htmlExt}` })
      )
    )
    .pipe(gulp.dest(destPath));
};

// アンダーバー「_」から始まるファイル以外をコンパイル
const pug = (done) => {
  compile([conf.pug.src], conf.pug.dest, true);
  done();
};

// ページ用のインクルードファイルのコンパイル
const pugInclude = (done) => {
  // Browsersyncが立ち上がっていた場合
  if (conf.browserSync.viewPage) {
    const includeDir =
      conf.pug.srcDir + path.dirname(conf.browserSync.viewPage) + '/';
    const fileName = path.basename(
      conf.browserSync.viewPage,
      `.${conf.ext.htmlExt}`
    );
    const viewPageSrcPath =
      conf.pug.srcDir +
      conf.browserSync.viewPage.match(/^(.+)\.s?html$/)[1] +
      '.pug';
    const viewPageDestPath =
      conf.dir.src + conf.browserSync.viewPage.match(/^(.*\/).+\.s?html$/)[1];
    // インクルード格納用のディレクトリがあればコンパイル
    if (fs.existsSync(includeDir + '_' + fileName)) {
      compile(viewPageSrcPath, viewPageDestPath, false);
    }
  }
  done();
};

// pugファイル全てをコンパイル
const pugAll = (done) => {
  // Browsersyncが立ち上がっていた場合
  if (conf.browserSync.viewPage) {
    const viewPageSrcPath =
      conf.pug.srcDir +
      conf.browserSync.viewPage.match(/^(.+)\.s?html$/)[1] +
      '.pug';
    const viewPageDestPath =
      conf.dir.src + conf.browserSync.viewPage.match(/^(.*\/).+\.s?html$/)[1];
    // Browsersyncで表示しているページがpugで生成されたかチェック
    try {
      fs.statSync(viewPageSrcPath);
      // 表示しているページのpugだけコンパイル
      compile(viewPageSrcPath, viewPageDestPath, false);
      // 表示しているページ以外の全てのpugをコンパイル
      compile([conf.pug.src, '!' + viewPageSrcPath], conf.pug.dest, false);
    } catch (err) {
      // pugで生成されていないので終了
      if (err.code === 'ENOENT') {
        done();
      }
    }
  }
  // リリース時
  else {
    // コンパイル結果のログを出力しない
    delete conf.pug.options.verbose;
    compile([conf.pug.src], conf.pug.dest, false);
  }
  done();
};
export { pug, pugAll, pugInclude };

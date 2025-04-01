/*
 * ファイルの更新監視
 */

import gulp from 'gulp';
import c from 'ansi-colors';
import browserSync from 'browser-sync';
import { deleteAsync } from 'del';
import fileExists from 'file-exists';
import log from 'fancy-log';
import path from 'path';
import sharp from 'sharp';
import conf from './_config.js';

// ブラウザの更新
const reload = (done) => {
  browserSync.reload();
  done();
};
// JPEG、PNGを次世代画像形式に変換
const convertImageFormat = async (filePath) => {
  const imageDir = path.dirname(filePath);
  const imageName = conf.activeFile.filename;
  for (const format of conf.imageFormatList) {
    const destPath = `${imageDir}/${imageName}.${format.type}`;
    await sharp(filePath)
      .toFormat(format.type, { quality: format.quality })
      .toFile(destPath)
      .then((info) => {
        log(
          `Converted ${c.blue(filePath)} to ${c.yellow(
            format.type.toUpperCase()
          )} ${c.green(destPath)}`
        );
      })
      .catch((err) => {
        log(
          c.red(
            `Error converting image to ${c.yellow(
              format.type.toUpperCase()
            )}\n${err}`
          )
        );
      });
  }
};

// ファイルの更新監視
const watch = (done) => {
  const file = gulp.watch(conf.watch.file);
  file.on('all', (event, filePath) => {
    conf.activeFile.action = event;
    conf.activeFile.projectRootPath = path
      .normalize(filePath)
      .replace(path.resolve(), '')
      .replace(/\\/g, '/');
    conf.activeFile.documentRootPath = conf.activeFile.projectRootPath.replace(
      new RegExp(`^(${conf.dir.src}|${conf.dir.dest})`),
      ''
    );
    conf.activeFile.ext = path.extname(filePath).slice(1);
    conf.activeFile.filename = path.basename(filePath);
    conf.activeFile.dir = conf.activeFile.documentRootPath.replace(
      conf.activeFile.filename,
      ''
    );

    // 画像ファイル（JPEG、PNG）を追加、変更したら次世代画像形式に変換
    if (
      conf.activeFile.action === 'add' ||
      conf.activeFile.action === 'change'
    ) {
      if (conf.activeFile.ext.match(/(jpg|png)/)) {
        convertImageFormat(conf.activeFile.projectRootPath);
      }
    }

    // watchifyの対象ディレクトリにファイルを追加したらwatchifyTaskを実行
    if (conf.activeFile.action === 'add') {
      if (conf.activeFile.projectRootPath.indexOf(conf.dir.js) >= 0) {
        return gulp.series(['watchifyTask'])();
      }
    }

    // 削除コマンド
    if (conf.activeFile.action === 'unlink') {
      // 画像ファイルを削除
      if (conf.activeFile.ext.search(conf.ext.imageExts) >= 0) {
        const srcImagePath = `${conf.dir.src}${conf.activeFile.documentRootPath}`;
        const destImagePath = `${conf.dir.dest}${conf.activeFile.documentRootPath}`;
        const srcAvifPath = `${srcImagePath}.avif`;
        const destAvifPath = `${destImagePath}.avif`;
        const srcWebpPath = `${srcImagePath}.webp`;
        const destWebpPath = `${destImagePath}.webp`;
        const deleteImage = (path) => {
          if (fileExists.sync(path)) {
            log(`Deleted '${c.green(path)}'`);
            deleteAsync(path);
          }
        };
        deleteImage(srcAvifPath);
        deleteImage(srcWebpPath);
        deleteImage(destImagePath);
        deleteImage(destAvifPath);
        deleteImage(destWebpPath);
      }

      // Pugファイルを削除
      if (conf.activeFile.ext === 'pug') {
        // ファイル名の先頭に「_」がついていなかったら
        if (conf.activeFile.filename.search(/^_/) === -1) {
          const htmlPath =
            `${conf.dir.src}${conf.activeFile.documentRootPath}`.replace(
              new RegExp(`^${conf.pug.srcDir}/(.*).pug$`, 'g'),
              `${conf.pug.dest}/$1.${conf.ext.htmlExt}`
            );
          // htmlファイルが生成されていれば削除
          if (fileExists.sync(htmlPath)) {
            log(`Deleted '` + c.green(`${htmlPath}`) + `'`);
            deleteAsync(htmlPath);
          }
        }
      }

      // Sassファイルを削除
      if (conf.activeFile.ext === 'sass' || conf.activeFile.ext === 'scss') {
        // ファイル名の先頭に「_」がついていなかったら
        if (conf.activeFile.filename.search(/^_/) === -1) {
          const cssPath =
            `${conf.dir.src}${conf.activeFile.documentRootPath}`.replace(
              new RegExp(`^${conf.dir.sass}/(.*).(sass|scss)$`, 'g'),
              `${conf.sass.dest}/$1.css`
            );
          const cssMapPath = `${cssPath}.map`;

          // cssファイルが生成されていれば削除
          if (fileExists.sync(cssPath)) {
            log(`Deleted '` + c.green(`${cssPath}`) + `'`);
            deleteAsync(cssPath);
            // mapがあれば削除
            if (fileExists.sync(cssMapPath)) {
              log(`Deleted '` + c.green(`${cssMapPath}`) + `'`);
              deleteAsync(cssMapPath);
            }
          }
        }
      }

      // 「_js」以下のファイルを削除
      if (conf.activeFile.projectRootPath.indexOf(conf.dir.js) >= 0) {
        // ファイル名の先頭に「_」がついていなかったら
        if (conf.activeFile.filename.search(/^_/) === -1) {
          const jsPath =
            `${conf.dir.src}${conf.activeFile.documentRootPath}`.replace(
              new RegExp(`^${conf.dir.js}/(.*.js)$`, 'g'),
              `${conf.bundle.dest}/$1`
            );
          if (fileExists.sync(jsPath)) {
            log(`Deleted '` + c.green(`${jsPath}`) + `'`);
            deleteAsync(jsPath);
          }
        }
      }
    }
  });

  // HTML
  const html = gulp.watch(conf.watch.html, gulp.series('htmlhint'));
  // 修正したファイルと表示しているファイルが同じか
  // インクルードファイルを修正した場合はリロード
  html.on('change', (file) => {
    let editPath = file.replace(/\\/g, '/');
    editPath = editPath.substring(
      editPath.indexOf(conf.dir.src) + conf.dir.src.length,
      editPath.length
    );
    if (
      conf.browserSync.viewPage === editPath ||
      editPath.includes(conf.dir.includeHtml)
    ) {
      browserSync.reload();
    }
  });

  // Pug
  gulp.watch(conf.watch.pug.file, gulp.series('pug'));
  gulp.watch(conf.watch.pug.include, gulp.series('pugInclude'));
  gulp.watch(conf.watch.pug.all, gulp.series('pugAll'));

  // JS
  gulp.watch(conf.watch.js, reload);

  // PHP
  gulp.watch(conf.watch.php, reload);

  // SASS
  gulp.watch(conf.watch.sass, gulp.series('sassWatch', reload));
  gulp.watch(conf.watch.sassRoot, gulp.series('sassAll', reload));
  done();
};
export default watch;

/*
 * ファイルの削除
 */

import gulp from 'gulp';
import c from 'ansi-colors';
import { deleteAsync } from 'del';
import fileExists from 'file-exists';
import fs from 'fs';
import { globSync } from 'glob';
import log from 'fancy-log';
import through2 from 'through2';
import conf from './_config.js';

// src・dest内の空のフォルダを再帰的に削除
const deleteEmptyDir = (cb) => {
  const srcDir = globSync(`${conf.dir.src}/**/!(*.*)`, {
    ignore: [
      `${conf.dir.src}/**/wordpress/**/!(*.*)`,
      `${conf.dir.src}/**/movabletype/**/!(*.*)`,
      `${conf.dir.src}/**/a-blog/**/!(*.*)`
    ]
  }).reverse();
  const destDir = globSync(`${conf.dir.dest}/**/!(*.*)`).reverse();
  const targetDir = [...srcDir, ...destDir];
  targetDir.forEach(function (dir) {
    fs.stat(dir, function (err, stats) {
      if (err) {
        log(`Error accessing '${dir}': ${err.message}`);
        return;
      }
      // 拡張子がないファイルの場合エラーが出るので、ディレクトリの場合のみ処理を実行する。
      if (stats.isDirectory()) {
        const files = fs.readdirSync(dir);
        if (files.length === 0) {
          log(`Deleated directory '` + c.green(`${dir}`) + `'`);
          fs.rmdirSync(dir);
        }
      }
    });
  });
  cb();
};

// dest内の圧縮画像以外のファイルを削除
const deleteFile = () => {
  return deleteAsync([
    `${conf.dir.dest}/**/*.*`,
    `!${conf.dir.dest}/**/*.+(${conf.ext.imageExts})`
  ]);
};

// dest内の不要な圧縮画像削除
const deleteDestImage = () => {
  return gulp.src(`${conf.dir.dest}/**/*.+(${conf.ext.imageExts})`).pipe(
    through2.obj((file, enc, cb) => {
      const destImageFilePath = file.path;
      const srcImageFilePath =
        conf.dir.src + destImageFilePath.split(conf.dir.dest)[1];
      const getProjectRootPath = (path) => {
        const regexp = new RegExp(`${conf.dir.dest}.*`);
        return path.match(regexp)[0].replace(/\\/g, '/');
      };
      if (!fileExists.sync(srcImageFilePath)) {
        log(`Deleted '` + c.green(getProjectRootPath(destImageFilePath)) + `'`);
        deleteAsync(destImageFilePath);
      }
      cb();
    })
  );
};

export { deleteEmptyDir, deleteFile, deleteDestImage };

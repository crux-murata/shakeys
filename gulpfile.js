import pkg from 'gulp';
import browsersync from './_gulp-tasks/browsersync.js';
import cacheBust from './_gulp-tasks/cache-bust.js';
import copy from './_gulp-tasks/copy.js';
import css from './_gulp-tasks/css.js';
import {
  deleteEmptyDir,
  deleteFile,
  deleteDestImage
} from './_gulp-tasks/delete.js';
import gzip from './_gulp-tasks/gzip.js';
import imagemin from './_gulp-tasks/imagemin.js';
import { watchifyTask, browserifyTask } from './_gulp-tasks/jsbundle.js';
import jsmin from './_gulp-tasks/jsmin.js';
import { eslint, htmlhint } from './_gulp-tasks/lint.js';
import { pug, pugAll, pugInclude } from './_gulp-tasks/pug.js';
import { sassWatch, sassAll } from './_gulp-tasks/sass.js';
import sitemap from './_gulp-tasks/sitemap.js';
import spreadsheetToJson from './_gulp-tasks/spreadsheet-to-json.js';
import watch from './_gulp-tasks/watch.js';
const { series } = pkg;

/*
 * デフォルトタスク
 * 開発環境（developディレクトリ）をサーバー起動
 */
export default series(watchifyTask, browsersync, sassWatch, watch);

/*
 * コンパイルタスク
 * Pug、Sass、JavaScriptをコンパイル
 */
const compile = series(pugAll, sassAll, browserifyTask);
export { compile };

/*
 * リリースタスク
 */
const release = series(
  deleteDestImage,
  deleteEmptyDir,
  deleteFile,
  imagemin,
  copy,
  htmlhint,
  css,
  jsmin,
  cacheBust,
  gzip,
  sitemap
);
export { release };

/*
 * プレビュータスク
 * 本番環境（trunkディレクトリ）をサーバー起動
 * npx gulp preview --production
 */
const preview = series(browsersync);
export { preview };

/*
 * JSONタスク
 * Excelファイル・GoogleスプレッドシートからJSONファイルを作成し
 * すべてのPugファイルをコンパイル
 */
const json = series(spreadsheetToJson, pugAll);
export { json };

/*
 * パブリックタスク
 * npx gulp task で各タスクを実行
 */
export { browserifyTask };
export { cacheBust };
export { copy };
export { css };
export { deleteDestImage };
export { deleteEmptyDir };
export { deleteFile };
export { eslint };
export { gzip };
export { htmlhint };
export { jsmin };
export { imagemin };
export { pug };
export { pugAll };
export { pugInclude };
export { sassAll };
export { sassWatch };
export { sitemap };
export { spreadsheetToJson };

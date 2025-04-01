/*
 * BrowserSync
 */

import connectSSI from 'connect-ssi';
import browserSync from 'browser-sync';
import gulpMode from 'gulp-mode';
import conf from './_config.js';

const mode = gulpMode({
  modes: ['development', 'production'],
  default: 'development',
  verbose: false
});
const options = conf.browserSync.options;

// 現在表示しているhtmlファイルのパスを取得
const getViewPage = (req, res, next) => {
  const { url, headers } = req;
  const referer = headers.referer || '';

  // WordPressの404ページからリダイレクトされたかを判定
  const isRedirectedTo404 = url === '/404.html' && referer !== '';

  // ルート（"/"）への意図しないリクエストを除外
  const isUnintendedRootRequest = url === '/' && referer !== '';

  const match = url.match(/^.*\/(.+\.s?html)?$/);
  if (match && !isUnintendedRootRequest && !isRedirectedTo404) {
    conf.browserSync.viewPage = url.endsWith('/')
      ? `${url}index.${conf.ext.htmlExt}`
      : url;
  }

  next();
};

// 動的ページ
if (conf.browserSync.proxy) {
  options.proxy = {
    target: conf.browserSync.proxy,
    middleware: getViewPage
  };
}
// 静的ページ
else {
  let baseDir = conf.dir.src;
  if (mode.production()) {
    baseDir = conf.dir.dest;
  }
  options.server = {
    baseDir,
    middleware: [
      getViewPage,
      connectSSI({
        baseDir,
        ext: `.${conf.ext.htmlExt}`
      })
    ]
  };
}
const browsersync = (cb) => {
  browserSync.init(options);
  cb();
};
export default browsersync;

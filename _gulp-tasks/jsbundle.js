/*
 * JavaScriptファイルの結合
 */

import gulp from 'gulp';
import c from 'ansi-colors';
import { globSync } from 'glob';
import browserify from 'browserify';
import source from 'vinyl-source-stream';
import exorcist from 'exorcist';
import log from 'fancy-log';
import watchify from 'watchify';
import conf from './_config.js';
const compile = (watch) => {
  // エントリーポイントのファイルを抽出
  const entries = globSync(conf.bundle.src);
  // エントリーポイントのファイルがない場合は終了
  if (entries.length === 0) return;

  // エントリーポイントのファイルをループ
  entries.forEach(function (pathOriginal) {
    const path = pathOriginal.replace(/\\/g, '/');
    const file = path.slice(path.lastIndexOf('/') + 1);
    const fileName = file.split('.').shift();
    const option = {
      entries: path,
      extensions: ['js'],
      transform: [['babelify', conf.bundle.babelify]],
      standalone: `${fileName}Module`,
      debug: true,
      plugin: 'licensify'
    };
    let bundler = null;

    const bundle = () => {
      const destDir = path.replace(
        new RegExp(`${conf.dir.js}(.*)(/.*.js$)`),
        `${conf.bundle.dest}$1`
      );
      return (
        bundler
          .bundle()
          .on('error', function (err) {
            log(c.red('ERR! ') + err.message);
            this.emit('end');
          })
          // ログを別ファイルに出力
          .pipe(exorcist(destDir + '/' + fileName + '.js.map'))
          .pipe(source(file))
          .pipe(gulp.dest(destDir))
      );
    };

    if (watch) {
      option.cache = {};
      option.packageCache = {};
      bundler = watchify(browserify(option));
    } else {
      bundler = browserify(option);
    }

    bundler.on('update', bundle);

    // ログを出力
    bundler.on('log', function (message) {
      log(message);
    });

    return bundle();
  });
};

// 開発時はファイルの監視とbundle
const watchifyTask = (done) => {
  compile(true);
  done();
};

// リリース時はbundleのみ
const browserifyTask = (done) => {
  compile(false);
  done();
};
export { watchifyTask, browserifyTask };

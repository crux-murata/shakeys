/*
 * ファイルのコピー
 */

import gulp from 'gulp';
import conf from './_config.js';

const copy = () => {
  return gulp
    .src(conf.copy.src.globs, conf.copy.src.options)
    .pipe(gulp.dest(conf.dir.dest));
};

export default copy;

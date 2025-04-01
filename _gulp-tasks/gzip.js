/*
 * CSSとJSをgzip圧縮
 */

import gulp from 'gulp';
import gulpGzip from 'gulp-gzip';
import conf from './_config.js';

const gzip = () => {
  return gulp
    .src(conf.gzip.src)
    .pipe(gulpGzip())
    .pipe(gulp.dest(conf.gzip.dest));
};

export default gzip;

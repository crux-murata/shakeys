/*
 * JavaScriptの圧縮
 */

import gulp from 'gulp';
import uglify from 'gulp-uglify';
import conf from './_config.js';
const jsmin = () => {
  return gulp
    .src(conf.jsmin.src)
    .pipe(
      uglify({
        output: {
          comments: 'some'
        }
      })
    )
    .pipe(gulp.dest(conf.jsmin.dest));
};
export default jsmin;

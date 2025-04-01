/*
 * 画像（JPG、PNG、SVG）の圧縮
 *
 * 変更ファイルのみ圧縮
 * npx gulp imagemin
 * すべてのファイルを圧縮
 * npx gulp imagemin --all
 */

import gulp from 'gulp';
import changed from 'gulp-changed';
import gulpImagemin from 'gulp-imagemin';
import gulpMode from 'gulp-mode';
import mozjpeg from 'imagemin-mozjpeg';
import optipng from 'imagemin-optipng';
import svgo from 'imagemin-svgo';
import conf from './_config.js';
const mode = gulpMode({
  modes: ['all', 'changed'],
  default: 'changed',
  verbose: false
});

const imagemin = () => {
  return gulp
    .src(conf.imagemin.src.globs, conf.imagemin.src.options)
    .pipe(mode.changed(changed(conf.imagemin.dest)))
    .pipe(
      gulpImagemin(
        [
          mozjpeg(conf.imagemin.mozjpeg),
          optipng(conf.imagemin.optipng),
          svgo(conf.imagemin.svgo)
        ],
        {
          verbose: true
        }
      )
    )
    .pipe(gulp.dest(conf.imagemin.dest));
};
export default imagemin;

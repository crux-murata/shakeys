/*
 * メディアクエリをソート
 * 同じ条件のメディアクエリをまとめる
 * 圧縮
 */

import gulp from 'gulp';
import mqpacker from '@lipemat/css-mqpacker';
import CleanCSS from 'clean-css';
import postcss from 'gulp-postcss';
import sortCSSmq from 'sort-css-media-queries';
import conf from './_config.js';

const css = () => {
  return (
    gulp
      .src(conf.css.src)
      .pipe(
        postcss([
          // 同じ条件のメディアクエリをまとめる
          mqpacker({
            // メディアクエリをソート
            sort: sortCSSmq
          })
        ])
      )
      // 圧縮
      .on('data', function (file) {
        const bufferFile = new CleanCSS(conf.css.cleancss).minify(
          file.contents
        );
        return (file.contents = Buffer.from(bufferFile.styles));
      })
      .pipe(gulp.dest(conf.css.dest))
  );
};
export default css;

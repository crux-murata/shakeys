/*
 * htmlファイルから読み込んでいる
 * 画像、CSS、JS、PDFのパスのクエリにMD5ハッシュ値を付与
 */
import gulp from 'gulp';
import * as cheerio from 'cheerio';
import crypto from 'node:crypto';
import eventstream from 'event-stream';
import fs from 'fs';
import path from 'path';
import conf from './_config.js';

const cacheBust = () => {
  return gulp
    .src(conf.cacheBust.src)
    .pipe(
      eventstream.map((file, cb) => {
        // ハッシュ付きのパスを取得
        const getHashPath = (attrPath) => {
          const originalPath = attrPath.match(
            new RegExp(`^.*\\.(?:${conf.cacheBust.extensionReg})`)
          )[0];
          const pixelDensityDescriptor = attrPath.match(/\s[0-9]x$/) || '';
          const dependencyPath = path.join(file.base, originalPath);
          const data = fs.readFileSync(dependencyPath);
          const hash = crypto.createHash('md5');
          hash.update(data.toString(), 'utf8');
          return `${originalPath}?ver=${hash.digest(
            'hex'
          )}${pixelDensityDescriptor}`;
        };

        // ハッシュ値を付与しないファイルのチェック
        const isIgnoreFile = (path) => {
          // httpsから始まるパス
          if (/^(https?:)?(\/\/[\w!?/+\-_~;.,*&@#$%()'[\]]+)/.test(path)) {
            return true;
          }
          // _config.jsに定義した拡張子を含まないパス
          if (!new RegExp(`${conf.cacheBust.extensionReg}$`).test(path)) {
            return true;
          }
          return false;
        };

        // 属性値にハッシュを設定する
        const setAttrHash = (el, attrName) => {
          const attrVal = $(el).attr(attrName);
          if (isIgnoreFile(attrVal)) return;
          $(el).attr(attrName, getHashPath(attrVal));
        };

        // srcset 属性値にハッシュを設定する
        const setSrcsetHash = (el) => {
          const attrName = 'srcset';
          const srcsetVal = $(el).attr(attrName);
          if (attrName && typeof srcsetVal === 'undefined') return;
          const imgSrcsetPaths = srcsetVal.split(',');
          let hashPath = '';
          imgSrcsetPaths.forEach((path, i) => {
            if (i === 0) {
              hashPath += getHashPath(path);
            } else {
              hashPath += `, ${getHashPath(path.trim())}`;
            }
          });
          $(el).attr(attrName, hashPath);
        };

        // インクルード用HTMLはfalse（html head body 要素を挿入しない）
        const isDocument = !new RegExp(conf.cacheBust.noDocumentReg).test(
          file.path.replaceAll('\\', '/')
        );

        // HTMLを読み込む
        const $ = cheerio.load(file.contents.toString(), null, isDocument);

        $(conf.cacheBust.selector).each((i, el) => {
          switch (el.name) {
            case 'link':
            case 'a':
              setAttrHash(el, 'href');
              break;
            case 'source':
              setSrcsetHash(el);
              break;
            case 'img':
              setAttrHash(el, 'src');
              setSrcsetHash(el);
              break;
            case 'script':
              setAttrHash(el, 'src');
              break;
          }
        });

        // PHPの記述がコメントアウトされてしまうので、コメントアウトを削除
        const resultDom = $.root()
          .html()
          .replace(/<!--\?/, '<?')
          .replace(/\?-->/, '?>');

        // ファイルを置き換える
        file.contents = Buffer.from(resultDom);
        return cb(null, file);
      })
    )
    .pipe(gulp.dest(conf.dir.dest));
};

export default cacheBust;

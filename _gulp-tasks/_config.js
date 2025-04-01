const siteUrl = 'https://www.shakeys.jp';
const src = 'develop';
const dest = 'trunk';
const js = src + '/_js';
const pug = src + '/_pug';
const sass = src + '/_sass';
const includeHtml = '/assets/inc';
const htmlExt = 'html';
const imageExts = 'jpg|png|svg';
const imageFormatList = [
  {
    type: 'avif',
    quality: 50
  }
];

export default {
  siteUrl,
  // ディレクトリ名
  dir: {
    src,
    dest,
    js,
    pug,
    sass,
    includeHtml
  },

  // 拡張子
  ext: {
    htmlExt,
    imageExts
  },

  // 次世代画像の種類と圧縮品質
  imageFormatList,

  // Browsersyncの設定
  // 静的ページのみの場合は proxy は不要
  // php などの動的ページを扱う場合は proxy にホスト名を記述
  browserSync: {
    options: {
      // startPath: '/hoge/',
      notify: false,
      open: 'external'
    },
    viewPage: ''
  },

  // ファイルの変更監視の設定
  watch: {
    file: [src + '/**/*', '!' + src + '/**/font/**/demo/**/*'],
    pug: {
      file: pug + '/pages/**/!(_)*.pug',
      include: pug + '/pages/**/_*.pug',
      all: [
        pug + '/**/_*.pug',
        pug + '/**/*.json',
        '!' + pug + '/pages/**/_*.pug'
      ]
    },
    sass: sass + '/**/*.+(sass|scss)',
    sassRoot: [
      sass + '/_*/**/*.+(sass|scss)',
      '!' + sass + '/_mt/**/*.+(sass|scss)'
    ],
    html: src + '/**/*.+(html|shtml)',
    js: [src + '/**/*.js', '!' + js + '/**/*.js'],
    php: src + '/**/*.php'
  },

  // Pugの設定
  pug: {
    jsonDir: pug + '/_json/',
    srcDir: pug + '/pages',
    src: pug + '/pages/**/!(_)*.pug',
    dest: src,
    options: {
      basedir: pug,
      doctype: 'html',
      pretty: true,
      verbose: true
    }
  },

  // Sassの設定
  sass: {
    src: sass + '/**/*.+(sass|scss)',
    dest: src,
    baseScssPath: sass + '/assets/css/base.scss',
    options: {
      loadPaths: [sass]
    },
    autoprefixer: {
      grid: 'autoplace',
      cascade: false
    }
  },

  // JSのバンドル設定
  bundle: {
    src: js + '/**/!(_)*.js',
    dest: src,
    babelify: {
      global: true,
      presets: [['@babel/preset-env']]
    }
  },

  // sitemap.xml生成の設定
  sitemap: {
    src: [
      src +
        '/!(_*|assets|announcement|news|store-and-menu|slide)/**/*.+(html|shtml|pdf)',
      src + '/!(404).html',
      src + '/assets/**/*.pdf'
    ],
    srcDir: src,
    dest,
    siteUrl,
    // ファイル名の変更
    fileName: 'sitemap-static.xml'
  },

  // HTMLHintの設定
  htmlhint: {
    src: [dest + '/**/*.+(html|shtml)', '!' + dest + includeHtml + '/**/*'],
    htmlhintrc: '.htmlhintrc'
  },

  // cacheBustの設定
  cacheBust: {
    src: dest + '/**/*.+(html|shtml)',
    extensionReg: 'js|css|jpg|png|svg|webp|avif|pdf',
    noDocumentReg: `${includeHtml}`,
    selector:
      'link[rel="preload"],link[rel="stylesheet"],script[src],img,source,a'
  },

  // ESLintの設定
  eslint: {
    src: js + '/**/*.js',
    dest: js
  },

  // CSSのメディアクエリの整理、圧縮の設定
  css: {
    src: dest + '/**/*.css',
    dest,
    cleancss: {
      level: {
        1: {
          // セレクタをアルファベット順にソート
          tidySelectors: false
        }
      }
    }
  },

  // JSの圧縮設定
  jsmin: {
    src: dest + '/**/*.js',
    dest
  },

  // gzipの設定
  gzip: {
    src: dest + '/**/*.+(js|css)',
    dest
  },

  // JPEG、PNG、SVG画像の圧縮
  imagemin: {
    src: {
      globs: [
        src + '/**/*.+(' + imageExts + ')',
        '!' + src + '/_**/**/*.*',
        '!' + src + '/assets/font/**/*',
        '!' + src + '/**/assets_c/**/*',
        '!' + src + '/**/upfiles/**/*'
      ],
      options: {
        encoding: false
      }
    },
    dest,
    mozjpeg: {
      quality: 75,
      progressive: true
    },
    optipng: { optimizationLevel: 5 },
    svgo: {
      plugins: [
        // viewBox属性を削除する（widthとheight属性がある場合）。
        // 表示が崩れる原因になるので削除しない。
        {
          name: 'removeViewBox',
          active: false
        },
        // <metadata>を削除する。
        // 追加したmetadataを削除する必要はない。
        {
          name: 'removeMetadata',
          active: false
        },
        // SVGの仕様に含まれていないタグや属性、id属性やvertion属性を削除する。
        // 追加した要素を削除する必要はない。
        {
          name: 'removeUnknownsAndDefaults',
          active: false
        },
        // コードが短くなる場合だけ<path>に変換する。
        // アニメーションが動作しない可能性があるので変換しない。
        {
          name: 'convertShapeToPath',
          active: false
        },
        // 重複や不要な`<g>`タグを削除する。
        // アニメーションが動作しない可能性があるので変換しない
        {
          name: 'collapseGroups',
          active: false
        }
      ]
    }
  },

  // コピーの設定
  copy: {
    src: {
      globs: [
        src + '/**/*.*',
        '!' + src + '/_**/**/*.*',
        '!' + src + '/**/_**/**/*.*',
        '!' + src + '/**/*.htaccess',
        '!' + src + '/**/*.*.map',
        '!' + src + '/**/*.+(' + imageExts + ')',
        '!' + src + '/**/font/**/demo/**/*.*',
        '!' + src + '/announcement/**/*.*',
        '!' + src + '/news/**/*.*',
        '!' + src + '/slide/**/*.*',
        '!' + src + '/store-and-menu/**/*.*'
      ],
      options: {
        encoding: false,
        base: src,
        dot: true
      }
    }
  },

  // アクティブファイルの情報を格納するオブジェクト
  activeFile: {
    action: '',
    projectRootPath: '',
    documentRootPath: '',
    dir: '',
    filename: '',
    ext: ''
  }
};

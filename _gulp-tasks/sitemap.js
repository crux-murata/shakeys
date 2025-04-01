/*
 * XMLサイトマップを作成
 * <lastmod>の時間はGitのコミット日時
 */

import c from 'ansi-colors';
import log from 'fancy-log';
import fs from 'fs/promises';
import globule from 'globule';
import { exec } from 'child_process';
import { format } from 'date-fns';
import { promisify } from 'util';
import conf from './_config.js';

const execAsync = promisify(exec);

const sitemap = async (cb) => {
  const defaults = {
    fileName: 'sitemap.xml',
    mappings: []
  };

  const options = { ...defaults, ...conf.sitemap };

  // 対象ファイルのパスとコミット日時を持つオブジェクトの配列を返す
  const getFileList = async () => {
    options.src = options.src.map((src) => `${src}`);
    const files = globule.find({ src: options.src });
    const filePromises = files.map(async (file) => {
      try {
        const { stdout } = await execAsync(`git log -1 --format=%cI "${file}"`);
        const gitFromTime = stdout.trim();
        const formattedTime = format(
          new Date(gitFromTime),
          "yyyy-MM-dd'T'HH:mm:ssXXX"
        );
        return {
          file,
          lastmod: formattedTime
        };
      } catch (error) {
        log(c.yellow(`No Git commit found for file: ${file}`));
        return null;
      }
    });
    const fileList = await Promise.all(filePromises);
    return fileList.filter(Boolean);
  };

  // XMLサイトマップのコンテンツを返す
  const generateSitemapContent = (fileList) => {
    const sitemapHeader = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    const sitemapFooter = `</urlset>`;
    const sitemapBody = getSitemapBody(fileList);
    return sitemapHeader + sitemapBody + sitemapFooter;
  };

  // すべての<url>要素の文字列を返す
  const getSitemapBody = (fileList) => {
    return fileList
      .map(({ file, lastmod }) => getLocAndLastmod(file, lastmod))
      .sort((a, b) => a.loc.localeCompare(b.loc))
      .map(({ loc, lastmod }) => formatUrlElement(loc, lastmod))
      .join('');
  };

  // <loc>と<lastmod>の値を持つオブジェクトを返す
  const getLocAndLastmod = (file, lastmod) => {
    let loc = file.replace(options.srcDir, options.siteUrl);
    options.mappings.forEach((mapping) => {
      if (loc.includes(mapping.fromPath)) {
        loc = loc.replace(mapping.fromPath, mapping.toPath);
      }
    });
    // <loc>の末尾にindex.htmlとindex.phpが含まれていたら削除
    if (loc.endsWith('index.html') || loc.endsWith('index.php')) {
      loc = loc.replace(/index\.(html|php)$/, '');
    }
    return { loc, lastmod };
  };

  // <url>要素の文字列を返す
  const formatUrlElement = (loc, lastmod) => {
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>\n`;
  };

  // XMLサイトマップの作成
  const writeSitemapFile = async (content) => {
    try {
      await fs.writeFile(`${options.dest}/${options.fileName}`, `${content}\n`);
      const urlCount = (content.match(/<url>/g) || []).length;
      log(
        `Created '` +
          c.green(`${options.dest}/${options.fileName}`) +
          `' in ` +
          c.green(urlCount) +
          ` <url> elements.`
      );
    } catch (error) {
      log.error(
        c.red('ERROR! ') +
          `Failed to create '` +
          c.yellow(`${options.dest}/${options.fileName}`) +
          ` '${error}`
      );
    }
  };

  const init = async () => {
    try {
      const fileList = await getFileList();
      const sitemapContent = generateSitemapContent(fileList);
      await writeSitemapFile(sitemapContent);
    } catch (error) {
      log(c.red('ERROR! ') + error.message);
    }
  };

  await init();
  cb();
};

export default sitemap;

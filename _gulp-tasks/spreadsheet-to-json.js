/*
 * GoogleスプレッドシートのデータをJSONファイルとして生成
 * JSONファイルのファイル名はシート名
 */

import c from 'ansi-colors';
import { extractSheets } from 'spreadsheet-to-json';
import fs from 'fs/promises';
import log from 'fancy-log';
import conf from './_config.js';
import dotenv from 'dotenv';

dotenv.config();
const credentials = JSON.parse(
  await fs.readFile('gcp-credentials.json', 'utf8')
);

const spreadsheetToJson = async (cb) => {
  const options = {
    // google spreadhsheet key
    spreadsheetKey: process.env.SPREADSHEET_KEY,
    // google oauth2 credentials or API_KEY
    credentials,
    // 選択シートのみを対象とする場合はシート名を配列で指定
    // sheetsToExtract: ['sheetName', 'sheetName', 'sheetName'],
    // セルの値のフォーマット関数
    formatCell: (val) => {
      if (val === null) return '';
      if (val === 'TRUE') return true;
      if (val === 'FALSE') return false;
      // 数値だけの文字列を数値に変換
      if (/^[-]?([1-9]\d*|0)(\.\d+)?$/.test(val)) return Number(val);
      return val;
    }
  };

  // スプレッドシートデータを非同期に抽出
  const extractData = async () => {
    return new Promise((resolve, reject) => {
      extractSheets(options, (error, data) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });
  };

  // 'meta' シートを特別な形式に処理
  const processMetaSheet = (sheetData) => {
    const metaData = {};
    for (const rowData of sheetData) {
      const pageData = {};
      for (const [key, value] of Object.entries(rowData)) {
        // 'pageUrl' はメタデータのキーになるためスキップ
        if (key === 'pageUrl') continue;
        // 残りのデータを pageData に追加
        pageData[key] = value;
      }
      // 'pageUrl' をキーにして metaData に追加
      metaData[rowData.pageUrl] = pageData;
    }
    return metaData;
  };

  // JSONファイルを指定ディレクトリに非同期に書き込み
  const writeJsonFile = async (fileName, data) => {
    const jsonStr = JSON.stringify(data, null, 2);
    const jsonPath = `${conf.pug.jsonDir}${fileName}.json`;
    try {
      // 出力ディレクトリを再帰的に作成（存在する場合はスキップ）
      await fs.mkdir(conf.pug.jsonDir, { recursive: true });
      // JSONファイルを非同期に書き込み
      await fs.writeFile(jsonPath, jsonStr);
      log(`Created '` + c.green(jsonPath) + `'`);
    } catch (error) {
      log.error(
        c.red('ERROR! ') +
          `Failed to create '` +
          c.yellow(jsonPath) +
          `' ` +
          error
      );
    }
  };

  const init = async () => {
    try {
      // スプレッドシートデータの抽出
      const data = await extractData();
      // 各シートデータを処理
      for (const [sheetName, sheetData] of Object.entries(data)) {
        // シート名が正しい形式か確認
        if (!/^[0-9a-zA-Z_-]*$/.test(sheetName)) continue;
        // 'meta' シートの場合、特別な処理を実行
        if (sheetName === 'meta') {
          const metaData = processMetaSheet(sheetData);
          await writeJsonFile(sheetName, metaData);
        } else {
          // 通常のシートの場合
          await writeJsonFile(sheetName, sheetData);
        }
      }
    } catch (error) {
      log(c.red('ERROR! ') + error.message);
    }
  };

  await init();
  cb();
};

// gulp のタスクを登録
export default spreadsheetToJson;

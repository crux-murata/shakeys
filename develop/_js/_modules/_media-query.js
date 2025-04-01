/*
 * メディアクエリでJavaScriptを切り替え
 * @example
 * MediaQuery.matches('max', 'md', () => {
 *   console.log('以下')
 * })
 * MediaQuery.matches('min', 'md', () => {
 *   console.log('以上')
 * })
 * MediaQuery.matches('between', ['md', 'sm'], () => {
 *   console.log('間')
 * })
 */

import { breakpoints, baseFontSize } from '~/_globals/_variables.js';

class MediaQuery {
  /*
   * メディアクエリが変化した時（読み込み、リサイズ）に発火
   * @param {string} feature メディア特性（'max' | 'min' | 'between'）
   * @param {string | Number | Array} width ブレイクポイントの幅
   * @param {boolean} callback 処理
   */
  static matches(feature, width, callback) {
    const mediaQueryString = this.#buildMediaQueryString(feature, width);
    const mql = window.matchMedia(mediaQueryString);
    const listener = (e) => {
      if (e.matches) {
        callback();
      }
    };

    // ページ読み込み時に実行
    if (mql.matches) {
      callback();
    }

    // ウィンドウサイズ変更時に実行
    mql.addEventListener('change', listener);

    // イベントリスナーを削除
    return () => mql.removeEventListener('change', listener);
  }

  /*
   * メディアクエリの文字列を構築
   * @param {string} feature メディア特性（'max' | 'min' | 'between'）
   * @param {string | Number | Array} width ブレイクポイントの幅
   * @return {string} メディアクエリの文字列
   */
  static #buildMediaQueryString(feature, width) {
    switch (feature) {
      case 'max':
        return `(max-width: ${this.#getWidth(width)}rem)`;
      case 'min':
        return `not all and (max-width: ${this.#getWidth(width)}rem)`;
      case 'between': {
        const [max, min] = [
          this.#getWidth(width[0]),
          this.#getWidth(width[1]) + 1
        ];
        return `(max-width: ${max}rem) and (min-width: ${min}rem)`;
      }
      default:
        throw new Error('Invalid feature type');
    }
  }

  /*
   * メディアクエリの幅を返す
   * @param {string | number } width ブレイクポイントの幅
   * @return {number} ブレイクポイントの幅
   */
  static #getWidth(val) {
    const width = typeof val === 'number' ? `${val}` : `${breakpoints[val]}`;
    return (Number(width) / baseFontSize).toFixed(4);
  }
}
export default MediaQuery;

/*
 * ページ読み込み時に
 * anchorパラメーターに指定したID要素までスクロール
 *
 * リンクの指定例
 * <a href="/?anchor=id">リンク</a>
 */

import SmoothScroll from '../_modules/_smooth-scroll.js';

class ScrollParameter {
  #smoothScrollOptions;
  #anchorId;

  constructor(smoothScrollOptions) {
    this.#smoothScrollOptions = smoothScrollOptions;
    this.#anchorId = null;
    this.#init();
  }

  #init = () => {
    this.#getAnchorId();
    window.addEventListener('load', () => {
      this.#scrollWindow();
    });
  };

  #scrollWindow = () => {
    if (this.#anchorId) {
      const targetId = `#${this.#anchorId}`;
      const smoothScroll = new SmoothScroll(
        targetId,
        this.#smoothScrollOptions
      );
    }
  };

  // URLパラメータからアンカーIDを取得
  #getAnchorId = () => {
    const urlParam = location.search.substring(1);
    if (urlParam) {
      const param = urlParam.split('&');
      const paramObj = {};
      for (let i = 0; i < param.length; i++) {
        const paramItem = param[i].split('=');
        paramObj[paramItem[0]] = paramItem[1];
      }
      this.#anchorId = paramObj.anchor;
    }
  };
}
export default ScrollParameter;

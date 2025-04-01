/*
 * 任意の要素の高さを監視し、
 * その高さを指定されたCSS変数に設定する
 */

import { baseFontSize } from '~/_globals/_variables.js';

class ElementHeightToCSSVar {
  /**
   * @param {string} elementSelector - 高さを監視する要素のセレクタ文字列
   * @param {string} cssVarName - 更新するCSS変数の名前（--は自動付与）
   */
  constructor(elementSelector, cssVarName) {
    this.element = document.querySelector(elementSelector);
    this.cssVarName = cssVarName;
    if (this.element && this.cssVarName) {
      this.updateElementHeight();
      this.observeElementHeight();
    }
  }

  // 要素の高さを指定されたCSS変数に更新
  updateElementHeight() {
    const elementHeight = this.element.offsetHeight;
    const value =
      elementHeight === 0 ? '0' : `${elementHeight / baseFontSize}rem`;
    document.documentElement.style.setProperty(`--${this.cssVarName}`, value);
  }

  // ResizeObserverを使用して要素の高さの変化を監視
  observeElementHeight() {
    const resizeObserver = new ResizeObserver(() => this.updateElementHeight());
    resizeObserver.observe(this.element);
  }
}
export default ElementHeightToCSSVar;

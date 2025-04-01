/*
 * meta[name="viewport"]のcontent属性のwidthを変更
 */

import { breakpoints } from '~/_globals/_variables.js';
import debounce from '~/_utilities/_debounce.js';

class ViewportChanger {
  constructor() {
    this.staticWidth = null;
    this.smallWidth = breakpoints.sm;
    this.minWidth = breakpoints.xs;
    this.viewport = document.querySelector('meta[name="viewport"]');
    this.init();
  }

  init() {
    this.setViewportContent();
    addEventListener('resize', debounce(this.setViewportContent));
  }

  /*
   * meta[name="viewport"]のcontent属性に幅を設定
   */
  setViewportContent = () => {
    const content = this.buildViewportContentString();
    if (this.viewport.getAttribute('content') !== content) {
      this.viewport.setAttribute('content', content);
    }
  };

  /*
   * content属性のwidth文字列を構築
   * @return {string} content属性のwidth文字列
   */
  buildViewportContentString() {
    const { outerWidth } = window;
    // 最低幅の値
    if (outerWidth < this.minWidth) {
      return `width=${this.minWidth}`;
    }
    // 固定幅の値
    else if (this.staticWidth && outerWidth > this.smallWidth) {
      return `width=${this.staticWidth}`;
    }
    // レスポンシブの値
    else {
      return 'width=device-width, initial-scale=1, viewport-fit=cover';
    }
  }
}
const viewportChanger = new ViewportChanger();
export default viewportChanger;

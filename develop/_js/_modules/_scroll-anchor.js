/*
 * 指定のアンカー要素までスクロール
 */

import SmoothScroll from '../_modules/_smooth-scroll.js';
import delegateEvent from '../_utilities/_delegate-event.js';

class ScrollAnchor {
  #defaults = {
    anchorSelector: 'a[href^="#"]'
  };

  #options;

  constructor(config) {
    this.#options = { ...this.#defaults, ...config };
    this.#init();
  }

  #init = () => {
    delegateEvent(
      document,
      'click',
      this.#options.anchorSelector,
      this.#handleAnchorClick
    );
  };

  #handleAnchorClick = (e, el) => {
    e.preventDefault();
    const anchor = el;
    const targetId = this.#getTargetId(anchor);
    const smoothScrollOptions = { ...this.#options };
    delete smoothScrollOptions.anchorSelector;
    const smoothScroll = new SmoothScroll(targetId, smoothScrollOptions);
  };

  #getTargetId = (anchor) => {
    const href = anchor.href;
    const params = new URLSearchParams(new URL(href).search);
    const anchorParam = params.get('anchor');
    return anchorParam ? `#${anchorParam}` : anchor.hash;
  };
}
export default ScrollAnchor;

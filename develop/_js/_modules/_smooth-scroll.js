/*
 * スムーススクロール
 */

import easeFunctions from '../_utilities/_ease-functions.js';

class SmoothScroll {
  #defaults = {
    duration: 1000,
    easing: 'easeOutQuad',
    fixedElementSelectors: ['#js-header']
  };

  #targetElement;
  #options;

  constructor(targetId, config) {
    this.#options = { ...this.#defaults, ...config };
    this.#targetElement = document.querySelector(targetId);
    this.#init();
  }

  #init = () => {
    if (!this.#targetElement) return;
    this.#scrollWindow();
  };

  #scrollWindow = () => {
    const start = window.scrollY;
    const targetTop = this.#calculateTargetTop();
    const startTime = performance.now();
    const performAnimation = () => {
      const currentTime = performance.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / this.#options.duration, 1);
      const easedProgress = easeFunctions[this.#options.easing](progress);
      window.scrollTo(0, start + (targetTop - start) * easedProgress);
      if (progress < 1) {
        requestAnimationFrame(performAnimation);
      }
    };
    requestAnimationFrame(performAnimation);
  };

  #calculateTargetTop = () => {
    let targetTop = this.#targetElement.offsetTop;
    if (this.#options.fixedElementSelectors) {
      targetTop -= this.#calculateFixedElementHeight();
    }
    return targetTop;
  };

  #calculateFixedElementHeight = () => {
    let fixedElementHeight = 0;
    for (const selector of this.#options.fixedElementSelectors) {
      const fixedElement = document.querySelector(selector);
      if (fixedElement) {
        fixedElementHeight += fixedElement.offsetHeight;
      }
    }
    return fixedElementHeight;
  };
}
export default SmoothScroll;

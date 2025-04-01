/*
 * Slide Up
 * @param {Node}   target スライドさせる要素
 * @param {Number} duration スライド時間をミリ秒で指定
 * @param {String} easing イージング名
 *
 * slideUp(target, duration, easing)
 */

import getCssEasing from './_get-css-easing.js';

const slideUp = (target, duration = 400, easing = 'easeInQuad') => {
  target.style.transitionProperty = 'height, margin, padding';
  target.style.transitionDuration = duration + 'ms';
  target.style.transitionTimingFunction = getCssEasing(easing);
  target.style.boxSizing = 'border-box';
  target.style.height = target.offsetHeight + 'px';
  // eslint-disable-next-line no-unused-expressions
  target.offsetHeight;
  target.style.overflow = 'hidden';
  target.style.height = 0;
  target.style.paddingTop = 0;
  target.style.paddingBottom = 0;
  target.style.marginTop = 0;
  target.style.marginBottom = 0;
  window.setTimeout(() => {
    target.style.display = 'none';
    target.style.removeProperty('height');
    target.style.removeProperty('padding-top');
    target.style.removeProperty('padding-bottom');
    target.style.removeProperty('margin-top');
    target.style.removeProperty('margin-bottom');
    target.style.removeProperty('overflow');
    target.style.removeProperty('transition-duration');
    target.style.removeProperty('transition-property');
  }, duration);
};
export default slideUp;

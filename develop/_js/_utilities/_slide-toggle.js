/*
 * Slide Toggle
 * @param {Node}   target スライドさせる要素
 * @param {Number} duration スライド時間をミリ秒で指定
 * @param {String} easing イージング名
 *
 * slideToggle(target, duration, easing)
 */

import slideDown from './_slide-down.js';
import slideUp from './_slide-up.js';

const slideToggle = (target, duration = 400, easing = 'easeInOutQuint') => {
  if (window.getComputedStyle(target).display === 'none') {
    return slideDown(target, duration, easing);
  } else {
    return slideUp(target, duration, easing);
  }
};
export default slideToggle;

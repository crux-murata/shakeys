/*
 * body要素のスクロールを無効化する
 * @param {Boolean} isScrollPrevent   スクロールの無効化／有効化（true false）
 * @param {Node}    animationElement  アニメーション終了後にスクロールを無効化したい要素
 *
 * bodyScrollPrevent(isScrollPrevent, animationElement)
 */

import ua from './_ua.js';

const bodyScrollPrevent = (isScrollPrevent, animationElement) => {
  const body = document.getElementsByTagName('body')[0];
  const isiOS = ua.iOS;
  const scrollBarWidth = window.innerWidth - document.body.clientWidth;
  let scrollPosition;
  ({
    init() {
      // スクロールを無効化
      if (isScrollPrevent) {
        this.addStyle();
      }
      // スクロールを有効化
      else {
        if (animationElement) {
          const style = getComputedStyle(animationElement);
          const animationProperty =
            style.animationName === 'none' ? 'transitionend' : 'animationend';
          addEventListener(
            animationProperty,
            () => {
              this.removeStyle();
            },
            { once: true }
          );
        } else {
          this.removeStyle();
        }
      }
    },
    addStyle() {
      if (isiOS) {
        scrollPosition = -window.pageYOffset;
        body.style.position = 'fixed';
        body.style.width = '100%';
        body.style.top = scrollPosition + 'px';
      } else {
        body.style.paddingRight = scrollBarWidth + 'px';
        body.style.overflow = 'hidden';
      }
    },
    removeStyle() {
      if (isiOS) {
        scrollPosition = parseInt(body.style.top.replace(/[^0-9]/g, ''));
        body.style.position = '';
        body.style.width = '';
        body.style.top = '';
        window.scrollTo(0, scrollPosition);
      } else {
        body.style.paddingRight = '';
        body.style.overflow = '';
      }
    }
  }).init();
};
export default bodyScrollPrevent;

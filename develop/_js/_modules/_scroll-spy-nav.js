/*
 * スクロール時にナビゲーションにカレントクラスを付与
 */

import throttle from '~/_utilities/_throttle.js';

class ScrollSpyNav {
  constructor() {
    this.header = document.getElementById('js-header') || null;
    this.anchors = Array.from(
      document.querySelectorAll('.l-headerNav a[href^="#"]')
    );
    this.currentClassName = 'is-current';
    this.throttleDelay = 100;
    this.init();
  }

  init() {
    document.addEventListener(
      'scroll',
      throttle(this.updateCurrentAnchor, this.throttleDelay)
    );
  }

  getHeaderHeight() {
    if (this.header) {
      const headerStyle = getComputedStyle(this.header);
      return headerStyle.position === 'fixed' ||
        headerStyle.position === 'sticky'
        ? this.header.offsetHeight
        : 0;
    }
    return 0;
  }

  updateCurrentAnchor = () => {
    const scrollPos = window.scrollY || document.documentElement.scrollTop;
    const headerHeight = this.getHeaderHeight();
    this.anchors.forEach((anchor) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const targetOffset = target.offsetTop - headerHeight;
        if (
          targetOffset <= scrollPos &&
          targetOffset + target.clientHeight > scrollPos
        ) {
          anchor.classList.add(this.currentClassName);
        } else {
          anchor.classList.remove(this.currentClassName);
        }
      }
    });
  };
}
const scrollSpyNav = new ScrollSpyNav();
export default scrollSpyNav;

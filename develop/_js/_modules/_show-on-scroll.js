/*
 * 任意の要素の位置までスクロールしたらclassを付与
 *
 * data-sos-show：【必須】表示のトリガーとなる要素（セレクタ名） or 数値（上からの位置）
 * data-sos-hide：【任意】非表示するトリガーとなる要素（セレクタ名） or 数値（上からの位置）
 * data-sos-toggle：【任意】交差するごとに表示・非表示を繰り返す（値なし）
 *
 * htmlのdata属性で設定
 * <div class="js-sos" data-sos-show="#js-hoge" data-sos-hide="0" data-sos-toggle></div>
 *
 * data-sos-hideを指定せず、data-sos-toggleを指定した場合は、
 * data-sos-showで指定した要素より上スクロールで非表示となります。
 */

import throttle from '../_utilities/_throttle.js';

class ShowOnScroll {
  #defaults = {
    targetSelector: '.js-sos',
    showClassName: 'is-show',
    throttleDelay: 100
  };

  #options;
  #targetElementList;
  #targetElementListCount;
  #scrollPosition = 0;
  #previousScrollPosition = 0;
  #delayTimeoutID;

  constructor(config) {
    this.#options = { ...this.#defaults, ...config };
    this.#targetElementList = document.querySelectorAll(
      this.#options.targetSelector
    );
    this.#targetElementListCount = this.#targetElementList.length;
    this.#init();
  }

  #init = () => {
    window.addEventListener('load', this.#handleScroll);
    window.addEventListener(
      'scroll',
      throttle(this.#handleScroll, this.#options.throttleDelay)
    );
  };

  #handleScroll = () => {
    this.#scrollPosition = window.scrollY;
    if (this.#targetElementListCount === 0) {
      window.removeEventListener('scroll', this.#handleScroll);
      return;
    }
    const scrollHandler =
      this.#previousScrollPosition < this.#scrollPosition
        ? this.#scrollDown
        : this.#scrollUp;
    for (const target of this.#targetElementList) {
      scrollHandler(target);
    }
    this.#previousScrollPosition = this.#scrollPosition;
  };

  #scroll = (target, scrollPosition, showHideProp, isDown) => {
    const isToggle = typeof target.dataset.sosToggle !== 'undefined';
    const showHideTrigger = target.dataset[showHideProp] || target;
    const showHideOffsetValue = target.dataset[`${showHideProp}Offset`] || null;
    const showHidePositionObj = this.#computePosition(
      showHideTrigger,
      showHideOffsetValue
    );
    const showHideDelay = parseInt(target.dataset[`${showHideProp}Delay`]) || 0;
    const basePosition = showHidePositionObj.isNum
      ? scrollPosition
      : window.innerHeight;
    const isConditionMet =
      (isDown && basePosition > showHidePositionObj.position) ||
      (!isDown &&
        (showHidePositionObj.isNum
          ? scrollPosition <= showHidePositionObj.position
          : showHidePositionObj.position >= 0));
    if (showHideDelay && isConditionMet) {
      if (!this.#delayTimeoutID) {
        this.#delayTimeoutID = setTimeout(() => {
          if (isDown) {
            this.#showElement(target, isToggle);
          }
          if (!isDown && isToggle) {
            this.#hideElement(target);
          }
          this.#delayTimeoutID = null;
        }, showHideDelay);
      }
    }
    if (isConditionMet) {
      if (isDown) {
        this.#showElement(target, isToggle);
      }
      if (!isDown && isToggle) {
        this.#hideElement(target);
      }
    }
  };

  #scrollDown = (target) => {
    this.#scroll(target, this.#scrollPosition, 'sosShow', true);
  };

  #scrollUp = (target) => {
    this.#scroll(target, this.#scrollPosition, 'sosHide', false);
  };

  #showElement = (elm, isToggle) => {
    if (!isToggle && !elm.classList.contains(this.#options.showClassName)) {
      this.#targetElementListCount--;
    }
    elm.classList.add(this.#options.showClassName);
  };

  #hideElement = (elm) => {
    elm.classList.remove(this.#options.showClassName);
  };

  #computePosition = (target, offset) => {
    const positionObj = {
      isNum: false
    };
    if (/^[0-9]+$/.test(target)) {
      positionObj.isNum = true;
      positionObj.position = Number(target);
    } else {
      const targetElement =
        typeof target === 'object' ? target : document.querySelector(target);
      if (targetElement) {
        positionObj.position = Math.floor(
          targetElement.getBoundingClientRect().top
        );
      }
    }
    if (offset) {
      positionObj.position += parseInt(Number(offset));
    }
    return positionObj;
  };
}
const showOnScroll = new ShowOnScroll();
export default showOnScroll;

/*
 * 数値のカウントアップ・ダウン
 */

class Counter {
  #trrigerSelector;
  #defaults;
  #options;
  #easings;
  #counterList;
  constructor(config) {
    this.#trrigerSelector = '.js-counter';
    this.#defaults = {
      duration: 2000,
      easing: null,
      inviewClass: 'is-inview'
    };
    this.#options = { ...this.#defaults, ...config };
    this.#easings = {
      easeOutQuad: (t) => t * (2 - t),
      easeOutCubic: (t) => --t * t * t + 1,
      easeOutQuart: (t) => 1 - --t * t * t * t,
      easeOutQuint: (t) => 1 + --t * t * t * t * t
    };
    this.#counterList = document.querySelectorAll(this.#trrigerSelector);
    this.#init();
  }

  #init() {
    for (const el of this.#counterList) {
      this.#setStartNumber(el);
      this.#observeNumber(el);
    }
  }

  // カウント開始数を設定
  #setStartNumber(el) {
    const start = Number(el.dataset.countStart) || 0;
    el.dataset.countEnd = el.textContent;
    el.textContent = start;
    el.style.opacity = 1;
  }

  // 数値のclass属性を監視
  #observeNumber(el) {
    // オブザーバーの作成
    const observer = new MutationObserver(() => {
      // 画面と数値が交差した時のclassが付与されたら
      if (el.classList.contains(this.#options.inviewClass)) {
        this.countNumber(el);
      }
    });
    // 監視の開始
    observer.observe(el, {
      attributes: true,
      attributeFilter: ['class']
    });
  }

  // 数値のカウント
  countNumber(el) {
    const start = Number(el.dataset.countStart) || 0;
    const endStr = el.dataset.countEnd;
    const end = parseFloat(endStr);
    const duration = Number(el.dataset.countDuration) || this.#options.duration;
    const decimal = endStr.split('.')[1];
    const digits = typeof decimal === 'undefined' ? 0 : decimal.length;
    const easing = el.dataset.countEasing
      ? this.#easings[el.dataset.countEasing]
      : this.#easings[this.#options.easing];
    let startTime = null;
    // ブラウザのフレームを更新するタイミング（16ms）毎に実行する関数
    const countAnimation = (currentTime) => {
      if (!startTime) startTime = currentTime;
      let progress = Math.min((currentTime - startTime) / duration, 1);

      // イージングの設定
      if (easing) {
        progress = easing(progress);
      }

      // htmlに数値を設定
      el.textContent = digits
        ? (progress * (end - start) + start).toFixed(digits)
        : Math.floor(progress * (end - start) + start);

      // カウントアニメーションを終了
      if (progress < 1) {
        requestAnimationFrame(countAnimation);
      }
    };
    requestAnimationFrame(countAnimation);
  }
}
export default Counter;

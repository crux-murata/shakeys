/*
 * 要素が画面から外れたらclass（is-outview）を付与
 */

class Outview {
  #outviewSelector;
  #outviewClass;
  #outviewList;
  constructor() {
    this.#outviewSelector = '.js-outview';
    this.#outviewClass = 'is-outview';
    this.#outviewList = document.querySelectorAll(this.#outviewSelector);
    this.#init();
  }

  #init() {
    this.#observeTarget();
  }

  #observeTarget() {
    for (const target of this.#outviewList) {
      const callback = (entries) => {
        for (const entry of entries) {
          // 画面と要素が交差
          if (entry.isIntersecting) {
            this.#removeOutClass(target);
          } else {
            this.#addOutClass(target);
          }
        }
      };
      const observer = new IntersectionObserver(callback);
      observer.observe(target);
    }
  }

  #removeOutClass(el) {
    el.classList.remove(this.#outviewClass);
  }

  #addOutClass(el) {
    el.classList.add(this.#outviewClass);
  }
}
const outview = new Outview();
export default outview;

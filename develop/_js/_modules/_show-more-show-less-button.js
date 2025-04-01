/*
 * コンテンツを開閉させるもっと見るボタン
 */

class ShowMoreShowLessButton {
  #defaults = {
    selector: '.js-showMore',
    customPropertyName: '--mask-height'
  };

  #options;
  #showMoreList;
  constructor(config) {
    this.#options = { ...this.#defaults, ...config };
    this.#showMoreList = document.querySelectorAll(this.#options.selector);
    this.#init();
  }

  #init() {
    for (const el of this.#showMoreList) {
      const trigger = el.querySelector('input[type="checkbox"]');
      const contentWrapper = el.querySelector('div');
      const content = contentWrapper.querySelector('div');
      const contentHeight = content.getBoundingClientRect().height;
      trigger.addEventListener('change', () => {
        if (trigger.checked) {
          contentWrapper.style.setProperty(
            this.#options.customPropertyName,
            contentHeight + 'px'
          );
        } else {
          contentWrapper.removeAttribute('style');
        }
      });
    }
  }
}
const showMoreShowLessButton = new ShowMoreShowLessButton();
export default showMoreShowLessButton;

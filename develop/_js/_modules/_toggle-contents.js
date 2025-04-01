/*
 * コンテンツの表示、非表示
 */

import getSiblings from '../_utilities/_get-siblings.js';
import slideDown from '../_utilities/_slide-down.js';
import slideUp from '../_utilities/_slide-up.js';

class ToggleContents {
  constructor() {
    this.toggleBtns = document.querySelectorAll('.js-toggleBtn');
    this.toggleBodyClass = 'js-toggleBody';
    this.toggleShowClass = 'is-show';
  }

  init() {
    for (const toggleBtn of this.toggleBtns) {
      const toggleBody = this.getToggleBody(toggleBtn);
      this.hideToggleBody(toggleBtn, toggleBody);
      this.clickToggleBtn(toggleBtn, toggleBody);
    }
  }

  // トグルボディを取得
  getToggleBody(toggleBtn) {
    const siblings = getSiblings(toggleBtn);
    // トグルボタンの子要素にトグルボディがある
    if (toggleBtn.querySelector(`.${this.toggleBodyClass}`)) {
      return toggleBtn.querySelector(`.${this.toggleBodyClass}`);
    }
    // トグルボタンの子要素にトグルボディがない
    else if (siblings) {
      // 兄弟要素にトグルボディがある
      for (const sibling of siblings) {
        if (sibling.classList.contains(this.toggleBodyClass)) {
          return sibling;
        }
      }
      // 子要素、兄弟要素にトグルボディがなければ次の要素
      return toggleBtn.nextElementSibling;
    }
  }

  // トグルボディの表示、非表示
  hideToggleBody(toggleBtn, toggleBody) {
    // トグルボディ自身にclass(is-show)があれば開く
    // 子要素にclass(is-current)が含まれていれば開く
    if (
      toggleBody.querySelector('.is-current') ||
      toggleBody.classList.contains(this.toggleShowClass)
    ) {
      toggleBtn.classList.add(this.toggleShowClass);
    }
    // カレント要素を含まなければ非表示
    else {
      toggleBody.style.display = 'none';
    }
  }

  // トグルボタンをクリック
  clickToggleBtn(toggleBtn, toggleBody) {
    toggleBtn.addEventListener('click', () => {
      // 表示していたら
      if (toggleBtn.classList.contains(this.toggleShowClass)) {
        toggleBtn.classList.remove(this.toggleShowClass);
        slideUp(toggleBody);
      }
      // 非表示だったら
      else {
        toggleBtn.classList.add(this.toggleShowClass);
        slideDown(toggleBody);
      }
    });
  }
}
const toggleContents = new ToggleContents();
toggleContents.init();
export default toggleContents;

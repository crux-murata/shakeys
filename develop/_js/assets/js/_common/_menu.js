/*
 * タブレット・スマホのメニュー
 */

import { inertOthers } from 'aria-hidden';
import { createFocusTrap } from 'focus-trap';
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';

class Menu {
  constructor() {
    this.body = document.body;
    this.menu = document.getElementById('js-menu');
    this.menuBtn = document.getElementById('js-burgerBtn');
    this.animationProperty = 'animationend'; // or transitionend
    this.showClass = 'is-menuShow';
    this.hideClass = 'is-menuHide';
    this.isAnimating = false;
    this.undoAriaHidden = null;
    this.trap = null;
    this.init();
  }

  init() {
    this.attachClickEventMenuBtn();
  }

  // 開く
  showMenu() {
    if (!this.isAnimating) {
      this.isAnimating = true;
      this.body.classList.remove(this.hideClass);
      this.body.classList.add(this.showClass);
      this.menuBtn.setAttribute('aria-label', 'メニューを閉じる');
      this.menuBtn.setAttribute('aria-expanded', 'true');
      this.menuBtn.textContent = 'Close';
      disableBodyScroll(this.menu, {
        reserveScrollBarGap: true
      });
      this.menu.addEventListener(
        this.animationProperty,
        () => {
          this.isAnimating = false;
          this.trap = createFocusTrap([this.menuBtn.parentNode, this.menu], {
            // Esc キーを押したときに無効化する
            escapeDeactivates: () => {
              this.hideMenu();
            },
            // 無効化したときにフォーカスを元の要素に戻す
            returnFocusOnDeactivate: true
          });
          this.trap.activate();
          this.undoAriaHidden = inertOthers([this.menu, this.menuBtn]);
        },
        { once: true }
      );
    }
  }

  // 閉じる
  hideMenu() {
    if (!this.isAnimating) {
      this.isAnimating = true;
      this.body.classList.remove(this.showClass);
      this.body.classList.add(this.hideClass);
      this.menuBtn.setAttribute('aria-label', 'メニューを開く');
      this.menuBtn.setAttribute('aria-expanded', 'false');
      this.menuBtn.textContent = 'Menu';
      enableBodyScroll(this.menu);
      this.menu.addEventListener(
        this.animationProperty,
        () => {
          this.isAnimating = false;
          this.undoAriaHidden();
          this.trap.deactivate();
        },
        { once: true }
      );
    }
  }

  // メニューボタンをクリック
  attachClickEventMenuBtn() {
    this.menuBtn.addEventListener('click', () => {
      if (this.body.classList.contains(this.showClass)) {
        this.hideMenu();
      } else {
        this.showMenu();
      }
    });
  }
}
const menu = new Menu();
export default menu;

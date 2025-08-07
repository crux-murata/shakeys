/*
 * メインメニュー、言語変更メニュー
 */

import { inertOthers } from 'aria-hidden';
import { createFocusTrap } from 'focus-trap';
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';

class Menu {
  constructor() {
    this.body = document.body;
    this.menu = document.getElementById('js-menu');
    this.menuBtns = document.querySelectorAll('.js-menuBtn');
    this.menuType = null;
    this.menuBtn = null;
    this.menuBtnLabel = null;
    this.menuBody = null;
    this.animationProperty = 'animationend'; // or transitionend
    this.showClass = 'is-menuShow';
    this.hideClass = 'is-menuHide';
    this.isAnimating = false;
    this.undoAriaHidden = null;
    this.trap = null;
    this.init();
  }

  init() {
    this.menuBtns.forEach((btn) => {
      btn.addEventListener('click', () => this.toggleMenu(btn));
    });
  }

  toggleMenu(btn) {
    this.setupMenuElements(btn);
    if (this.body.classList.contains(this.showClass)) {
      this.closeMenu();
    } else {
      this.showMenu();
    }
  }

  setupMenuElements(btn) {
    this.menuBtn = btn;
    this.menuType = btn.dataset.menuType;
    this.menuBtnLabel = btn.querySelector('span');
    this.menuBody = this.menu.querySelector(`.l-menuBody.is-${this.menuType}`);
  }

  showMenu() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.updateMenuState(true);
    disableBodyScroll(this.menu, {
      reserveScrollBarGap: true
    });
    this.menu.addEventListener(
      this.animationProperty,
      () => {
        this.isAnimating = false;
        this.trap = createFocusTrap([this.menu, this.menuBtn.parentNode], {
          // Esc キーを押したときに無効化する
          escapeDeactivates: () => {
            this.closeMenu();
          },
          // 無効化したときにフォーカスを元の要素に戻す
          returnFocusOnDeactivate: true
        });
        this.trap.activate();
        this.undoAriaHidden = inertOthers([this.menu, this.menuBtn.parentNode]);
      },
      { once: true }
    );
  }

  closeMenu() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.updateMenuState(false);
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

  updateMenuState(isOpen) {
    this.body.classList.toggle(this.showClass, isOpen);
    this.body.classList.toggle(this.closeClass, !isOpen);
    this.menuBtn.setAttribute('aria-expanded', String(isOpen));
    this.menuBody.style.display = isOpen ? 'block' : 'none';
    if (isOpen) {
      this.menuBtnLabel.textContent = 'Close';
    } else {
      this.menuBtnLabel.textContent =
        this.menuType === 'lang' ? 'Language' : 'Menu';
    }
  }
}
const menu = new Menu();
export default menu;

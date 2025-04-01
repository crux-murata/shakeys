/*
 * モーダルウィンドウ
 *
 * 使い方は以下を参照してください
 * https://codepen.io/taqumo/pen/ogvEemP
 */

import { inertOthers } from 'aria-hidden';
import { createFocusTrap } from 'focus-trap';
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';

export default class Modal {
  /**
   * コンストラクタ
   * @param {string} selector モーダルのトリガーとなる要素のセレクタ
   * @param {Object} config モーダルの設定オプション
   */
  constructor(selector, config) {
    this.classNames = {
      show: 'is-show',
      close: 'is-close',
      fullScreen: 'is-fullScreen',
      fitImage: 'is-fitImage'
    };
    this.animationNames = {
      show: 'modal-show',
      close: 'modal-close'
    };
    this.customProperties = {
      width: '--modal-content-width',
      padding: '--modal-content-padding',
      bgc: '--modal-content-bgc',
      color: '--modal-content-color'
    };
    this.defaults = {
      name: null,
      gallery: false,
      fullScreen: false,
      fitImage: false,
      width: null,
      padding: null,
      bgc: null,
      color: null
    };
    this.options = { ...this.defaults, ...config };
    this.modalTriggers = document.querySelectorAll(selector);
    this.modalElements = {};
    this.currentIndex = 1;
    this.trap = null;
    this.undoAriaHidden = null;
    this.init();
  }

  /**
   * 初期化メソッド
   * - ギャラリー表示の誤設定防止
   * - トリガー要素の初期化
   * - URLパラメータで指定したモーダルを表示
   */
  init() {
    if (this.modalTriggers.length <= 1) {
      this.options.gallery = false;
    }
    this.initializeTriggers();
    this.showModalFromUrl();
  }

  /**
   * トリガー要素の初期化
   * - 読み込み時に表示
   * - クリックイベントを設定
   */
  initializeTriggers() {
    this.modalTriggers.forEach((trigger, index) => {
      if (trigger.dataset.modalShow === '') {
        this.currentIndex = index + 1;
        this.showModal(trigger);
      }
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        this.currentIndex = index + 1;
        this.showModal(trigger);
      });
    });
  }

  /**
   * URLパラメータで指定したモーダルを表示
   */
  showModalFromUrl() {
    const modalParam = new URLSearchParams(window.location.search).get('modal');
    if (!modalParam) return;
    const target = [...this.modalTriggers].find(
      (trigger) => trigger.dataset.modalUrl === modalParam
    );
    if (target) {
      this.currentIndex = [...this.modalTriggers].indexOf(target) + 1;
      this.showModal(target);
    }
  }

  /**
   * モーダルを開く
   * @param {HTMLElement} trigger トリガー要素
   */
  showModal(trigger) {
    if (trigger.dataset.modalUrl) {
      this.updateUrl(trigger.dataset.modalUrl);
    }
    if (!this.modalElements.modal) {
      this.createModalHTML();
      this.insertModalContent(trigger);
      this.setupCloseHandlers();
      if (this.options.gallery) {
        this.setupGalleryNavigation();
      }
    }
    disableBodyScroll(this.modalElements.modal, { reserveScrollBarGap: true });
    this.modalElements.modal.addEventListener('animationend', (e) => {
      if (e.animationName === this.animationNames.show) {
        this.trap = createFocusTrap(this.modalElements.modal, {
          escapeDeactivates: () => this.closeModal(),
          returnFocusOnDeactivate: true
        });
        this.trap.activate();
        this.undoAriaHidden = inertOthers(this.modalElements.modal);
      }
    });
  }

  /**
   * URLの更新（モーダルパラメータの追加または削除）
   * @param {string|null} param モーダルパラメータ
   */
  updateUrl(param) {
    const url = new URL(window.location);
    param
      ? url.searchParams.set('modal', param)
      : url.searchParams.delete('modal');
    history.replaceState({ modal: param }, '', url.toString());
  }

  /**
   * モーダルのHTMLを生成し、DOMに挿入
   */
  createModalHTML() {
    const modalName = this.options.name
      ? `data-modal-name="${this.options.name}"`
      : '';
    const fullScreenClassName = this.options.fullScreen
      ? this.classNames.fullScreen
      : '';
    const fitImageClassName = this.options.fitImage
      ? this.classNames.fitImage
      : '';
    const counterHTML = this.options.gallery
      ? `
      <p id="js-modalCounter" class="e-modal_counter"></p>`
      : '';
    const arrowHTML = this.options.gallery
      ? `
      <button id="js-modalArrowNext" class="e-modal_arrow is-next" aria-label="次へ"><span></span></button>
      <button id="js-modalArrowPrev" class="e-modal_arrow is-prev" aria-label="前へ"><span></span></button>`
      : '';
    const modalHTML = `
      <div id="js-modal" class="e-modal ${this.classNames.show} ${fullScreenClassName} ${fitImageClassName}" role="dialog" aria-modal="true" ${modalName}>
        <div class="e-modal_inner">
          <div class="e-modal_dialog">
            ${counterHTML}
            <div id="js-modalContent" class="e-modal_content"></div>
            <button id="js-modalClose" class="e-modal_close" type="button" aria-label="閉じる"><span></span></button>
            ${arrowHTML}
          </div>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    this.modalElements = {
      modal: document.getElementById('js-modal'),
      content: document.getElementById('js-modalContent'),
      counter: document.getElementById('js-modalCounter'),
      close: document.getElementById('js-modalClose'),
      nextArrow: document.getElementById('js-modalArrowNext'),
      prevArrow: document.getElementById('js-modalArrowPrev')
    };
  }

  /**
   * モーダル内にコンテンツを挿入
   * @param {HTMLElement} trigger トリガー要素
   */
  insertModalContent(trigger) {
    if (trigger.dataset.modalImage) {
      this.insertImageContent(trigger.dataset.modalImage, trigger);
    }
    if (trigger.dataset.modalYoutube) {
      this.insertYouTubeContent(trigger.dataset.modalYoutube);
    }
    if (trigger.dataset.modalInline) {
      this.insertInlineContent(trigger.dataset.modalInline);
    }
    if (this.options.gallery && this.modalElements.counter) {
      this.modalElements.counter.textContent = `${this.currentIndex}/${this.modalTriggers.length}`;
    }
    this.updateModalContentCustomProperty(trigger);
  }

  /**
   * モーダル内に画像コンテンツを挿入
   *
   * @param {string} attributes 画像の属性（JSONフォーマット）
   * @param {HTMLElement} trigger トリガー要素
   */
  insertImageContent(attributes, trigger) {
    const imgAttributes = {
      alt: '',
      ...JSON.parse(attributes)
    };
    const img = new Image();
    img.src = imgAttributes.src;
    img.alt = imgAttributes.alt;
    img.addEventListener('load', () => {
      imgAttributes.width = imgAttributes.width || img.naturalWidth;
      imgAttributes.height = imgAttributes.height || img.naturalHeight;
      const imgAttributesHTML = Object.entries(imgAttributes)
        .map(([key, value]) => `${key}="${value}"`)
        .join(' ');
      const captionHTML = trigger.dataset.modalCaption
        ? `<p class="e-modalImage_caption">${trigger.dataset.modalCaption}</p>`
        : '';
      this.modalElements.content.innerHTML = `
        <div class="e-modal_body">
          <div class="e-modalImage">
            <div class="e-modalImage_img">
              <img ${imgAttributesHTML}>
            </div>
            ${captionHTML}
          </div>
        </div>`;
    });
  }

  /**
   * モーダル内にYouTubeコンテンツを挿入
   *
   * @param {string} id 表示するYouTube動画のID
   */
  insertYouTubeContent(id) {
    this.modalElements.content.innerHTML = `
      <div class="e-modal_body">
        <div class="e-modal_video">
          <iframe src="https://www.youtube-nocookie.com/embed/${id}"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen>
          </iframe>
        </div>
      </div>`;
  }

  /**
   * モーダル内にインラインコンテンツを挿入
   *
   * @param {string} id 挿入する要素のIDまたは、テンプレート要素のID
   */
  insertInlineContent(id) {
    const inlineContent = /^[#.]/.test(id)
      ? document.querySelector(id)?.cloneNode(true)
      : document.querySelector(id)?.content.cloneNode(true);
    if (inlineContent) {
      this.modalElements.content.innerHTML = '<div class="e-modal_body"></div>';
      this.modalElements.content
        .querySelector('.e-modal_body')
        .appendChild(inlineContent);
    }
  }

  /**
   * モーダルコンテンツに関わるカスタムプロパティ（CSS変数）を更新
   *
   * @param {HTMLElement} trigger トリガー要素
   */
  updateModalContentCustomProperty(trigger) {
    Object.keys(this.customProperties).forEach((property) => {
      let value =
        trigger.dataset[
          `modal${property.charAt(0).toUpperCase()}${property.slice(1)}`
        ] ||
        this.options[property] ||
        '';
      value = this.isValidPxValue(value) ? this.pxToRem(value) : value;
      this.modalElements.modal.style.setProperty(
        this.customProperties[property],
        value
      );
    });
  }

  /**
   * ギャラリーのナビゲーション設定
   */
  setupGalleryNavigation() {
    if (!this.options.gallery) return;
    const navigate = (isNext) => {
      const totalTriggers = this.modalTriggers.length;
      const newIndex =
        (this.currentIndex - 1 + (isNext ? 1 : -1) + totalTriggers) %
        totalTriggers;
      const newTrigger = this.modalTriggers[newIndex];
      this.currentIndex = newIndex + 1;
      this.insertModalContent(newTrigger);
      this.updateUrl(newTrigger.dataset.modalUrl);
    };
    this.modalElements.nextArrow?.addEventListener('click', () =>
      navigate(true)
    );
    this.modalElements.prevArrow?.addEventListener('click', () =>
      navigate(false)
    );
  }

  /**
   * モーダルを削除するためのイベントハンドラを設定
   */
  setupCloseHandlers() {
    this.modalElements.modal.addEventListener('click', (e) => {
      const { content, nextArrow, prevArrow } = this.modalElements;
      const isClickOutsideContent = !content.contains(e.target);
      const isClickOutsideArrows =
        !nextArrow?.contains(e.target) && !prevArrow?.contains(e.target);
      if (isClickOutsideContent && isClickOutsideArrows) {
        this.closeModal();
      }
    });
    this.modalElements.content.addEventListener('click', (e) =>
      e.stopPropagation()
    );
  }

  /**
   * モーダルを閉じる
   */
  closeModal() {
    this.updateUrl(null);
    this.modalElements.modal.classList.remove(this.classNames.show);
    this.modalElements.modal.classList.add(this.classNames.close);
    this.modalElements.modal.addEventListener('animationend', (e) => {
      if (e.animationName === this.animationNames.close) {
        this.modalElements.modal.remove();
        this.trap.deactivate();
        this.undoAriaHidden();
        enableBodyScroll(this.modalElements.modal);
        this.modalElements = {};
      }
    });
  }

  /**
   * px単位の値かどうかを判定
   *
   * @param {string} value チェック対象の文字列。
   * @returns {boolean} 数値 + px形式の場合はtrue、それ以外はfalseを返します。
   */
  isValidPxValue(value) {
    return /^-?\d+(\.\d+)?px$/.test(value);
  }

  /**
   * px単位の値をrem単位の値に変換
   *
   * @param {string} pxValue px単位の文字列（例: "10px"）
   * @returns {string} rem単位の文字列（例: "0.625rem"）
   */
  pxToRem(pxValue) {
    // 基準フォントサイズを取得（通常は16px）
    const rootFontSize = parseFloat(
      getComputedStyle(document.documentElement).fontSize
    );
    // px文字列から数値を抽出し、remに変換
    const pxNumber = parseFloat(pxValue);
    const remValue = pxNumber / rootFontSize;
    return `${remValue}rem`;
  }
}

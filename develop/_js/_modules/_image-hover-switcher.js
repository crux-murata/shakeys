/*
 * マウスオーバーで画像を変更
 */

class ImageHoverSwitcher {
  #imgSelector;
  #hoverSuffix;
  #event;
  #anchorWithImgHover;

  /**
   * コンストラクタ
   * @param {string} imgSelector - ホバー対象の画像を特定するセレクタ（デフォルト: '.js-imghover'）
   * @param {string} hoverSuffix - ホバー時に付与するサフィックス（デフォルト: '_on'）
   */
  constructor(imgSelector = '.js-imghover', hoverSuffix = '_on') {
    this.#imgSelector = imgSelector;
    this.#hoverSuffix = hoverSuffix;
    this.#event = this.#getEventTypes();
    this.#anchorWithImgHover = this.#getAnchorsWithImgHover();
    this.#init();
  }

  /**
   * デバイスに応じたホバーイベントのタイプを取得する
   * @return {Object} enter（ホバー開始）、leave（ホバー終了）のイベントタイプ
   */
  #getEventTypes() {
    return {
      enter: window.ontouchstart === null ? 'touchstart' : 'mouseover',
      leave: window.ontouchend === null ? 'touchend' : 'mouseout'
    };
  }

  /**
   * ホバー対象の画像を含むリンク要素を取得する
   * @return {Array} ホバー対象のリンク要素の配列
   */
  #getAnchorsWithImgHover() {
    const anchors = document.querySelectorAll('a');
    return Array.from(anchors).filter((link) =>
      link.querySelector(this.#imgSelector)
    );
  }

  /**
   * ホバーイベントのリスナーを各リンク要素に設定する
   */
  #init() {
    this.#anchorWithImgHover.forEach((anchor) => {
      const images = anchor.querySelectorAll(this.#imgSelector);
      anchor.addEventListener(this.#event.enter, () =>
        this.#toggleHover(images, true)
      );
      anchor.addEventListener(this.#event.leave, () =>
        this.#toggleHover(images, false)
      );
    });
  }

  /**
   * 画像のホバー状態を切り替える
   * @param {NodeList} images - ホバー対象の画像リスト
   * @param {boolean} isHover - ホバー状態（true: ホバー中、false: ホバー解除）
   */
  #toggleHover(images, isHover) {
    images.forEach((img) => {
      isHover ? this.#onHover(img) : this.#offHover(img);
    });
  }

  /**
   * 画像をホバー状態にする
   * @param {HTMLImageElement} img - 対象の画像要素
   */
  #onHover(img) {
    this.#toggleImageFileName(img, true);
  }

  /**
   * 画像のホバー状態を解除する
   * @param {HTMLImageElement} img - 対象の画像要素
   */
  #offHover(img) {
    this.#toggleImageFileName(img, false);
  }

  /**
   * 画像ファイル名にサフィックスを追加または削除する
   * @param {HTMLImageElement} img - 対象の画像要素
   * @param {boolean} isHover - ホバー状態（true: サフィックス追加、false: サフィックス削除）
   */
  #toggleImageFileName(img, isHover) {
    const method = isHover
      ? this.#addHoverSuffixToImageFileName
      : this.#removeHoverSuffixFromImageFileName;

    // <img>のsrcを変更
    img.src = method.call(this, img.src);

    // <img>のsrcsetを変更
    const srcset = img.getAttribute('srcset');
    if (srcset) {
      img.srcset = method.call(this, srcset);
    }

    // <picture>内の<source>のsrcsetを変更
    const picture = img.closest('picture');
    if (picture) {
      picture.querySelectorAll('source').forEach((source) => {
        const srcset = source.getAttribute('srcset');
        if (srcset) {
          source.srcset = method.call(this, srcset);
        }
      });
    }
  }

  /**
   * 画像ファイル名にホバー用サフィックスを追加する
   * @param {string} path - 画像ファイルのパス
   * @return {string} サフィックスを追加したパス
   */
  #addHoverSuffixToImageFileName(path) {
    path = path.replace(
      /\/([^/]+)(\.png|\.jpg)(\?[^"]*)?/,
      `/$1${this.#hoverSuffix}$2$3`
    );
    path = path.replace(
      /\/([^/]+)(@2x)(\.png|\.jpg)(\?[^"]*)?/,
      `/$1${this.#hoverSuffix}$2$3$4`
    );
    return path;
  }

  /**
   * 画像ファイル名からホバー用サフィックスを削除する
   * @param {string} path - 画像ファイルのパス
   * @return {string} サフィックスを削除したパス
   */
  #removeHoverSuffixFromImageFileName(path) {
    return path.replace(new RegExp(`${this.#hoverSuffix}`, 'g'), '');
  }
}

const imageHoverSwitcher = new ImageHoverSwitcher();
export default imageHoverSwitcher;

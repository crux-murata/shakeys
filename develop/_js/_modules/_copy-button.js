/*
 * コピーボタン
 *
 * HTMLのdata属性にコピーしたいテキストを設定
 * <button class="e-btn js-copyBtn" type="button" data-copy="コピーしたいテキスト">コピー</button>
 */

class CopyButton {
  constructor(selector = '.js-copyBtn') {
    this.copyBtnList = document.querySelectorAll(selector);
    if (this.copyBtnList.length > 0) {
      this.init();
    }
  }

  init() {
    for (const btn of this.copyBtnList) {
      btn.addEventListener('click', () => {
        this.copyText(btn);
      });
    }
  }

  /*
   * クリップボードに文字列を書き込み
   * @param {HTMLElement} btn コピーするボタン
   */
  copyText(btn) {
    const text = btn.dataset.copy;
    navigator.clipboard.writeText(text).then(() => {
      this.showTooltip(btn, 'コピーしました');
    });
  }

  /*
   * クリップボードに文字列を書き込み
   * @param {HTMLElement} btn コピーするボタン
   */
  showTooltip(btn) {
    if (!btn.querySelector('.js-btnTooltip')) {
      btn.insertAdjacentHTML(
        'beforeend',
        `<span class="e-btn_tooltip js-btnTooltip">コピーしました</span>`
      );
      const btnTooltip = btn.querySelector('.js-btnTooltip');
      // メッセージを表示させるアニメーション終了後、要素を削除
      btnTooltip.addEventListener('animationend', () => {
        btnTooltip.remove();
      });
    }
  }
}
const copyButton = new CopyButton();
export default copyButton;

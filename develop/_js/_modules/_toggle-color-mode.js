/*
 * カラーモードの切り替え
 */

class ToggleColorMode {
  #colorModeMql;
  #colorModeBtn;
  #strageKey;
  #strageVal;
  constructor() {
    this.#colorModeMql = window.matchMedia('(prefers-color-scheme: dark)');
    this.#colorModeBtn = document.getElementById('js-colorModeBtn');
    this.#strageKey = 'colorMode';
    this.#strageVal = 'invert';
    this.#init();
  }

  #init() {
    this.#changeOsColorMode();
    this.#clickColorModeBtn();
  }

  // OSのカラーモードから反転
  #invertColorMode() {
    sessionStorage.setItem(this.#strageKey, this.#strageVal);
    document.documentElement.classList.add(this.#strageVal);
  }

  // OSのカラーモードに戻す
  #resetColorMode() {
    sessionStorage.removeItem(this.#strageKey);
    document.documentElement.classList.remove(this.#strageVal);
  }

  // OSのカラーモードの切り替え
  #changeOsColorMode() {
    this.#colorModeMql.addEventListener('change', () => {
      // セッションストレージが設定されている場合は削除（OSの設定優先）
      if (sessionStorage.getItem(this.#strageKey)) {
        this.#resetColorMode();
      }
    });
  }

  // カラーモードボタンをクリック
  #clickColorModeBtn() {
    this.#colorModeBtn.addEventListener('click', () => {
      sessionStorage.getItem(this.#strageKey)
        ? this.#resetColorMode()
        : this.#invertColorMode();
    });
  }
}
const toggleColorMode = new ToggleColorMode();
export default toggleColorMode;

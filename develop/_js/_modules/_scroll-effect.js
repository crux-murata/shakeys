/*
 * スクロール時のエフェクト
 *
 * 下にスクロールでページトップボタンを非表示
 * 上にスクロールでページトップボタンを表示
 */

class ScrollEffect {
  constructor() {
    this.btnPageTop = document.getElementById('js-btnPageTop');
    this.showPosition = 300;
    this.startPosition = 0;
    this.showPageTopClass = 'is-show';
    this.init();
  }

  init() {
    window.addEventListener('scroll', (e) => {
      const documentHeight = document.body.clientHeight;
      const currentPostion =
        document.documentElement.scrollTop || document.body.scrollTop;
      const scrollPosition = window.innerHeight + currentPostion;
      // 下にスクロール
      if (currentPostion > this.startPosition) {
        // 一番下までスクロールしたら表示
        if (documentHeight === scrollPosition) {
          this.btnPageTop.classList.add(this.showPageTopClass);
        }
        // 一番下以外は非表示
        else {
          this.btnPageTop.classList.remove(this.showPageTopClass);
        }
      }
      // 上にスクロール
      else {
        // SHOW_POSITIONより上は非表示
        if (currentPostion < this.showPosition) {
          this.btnPageTop.classList.remove(this.showPageTopClass);
        }
        // SHOW_POSITIONより下は表示
        else {
          this.btnPageTop.classList.add(this.showPageTopClass);
        }
      }
      this.startPosition = currentPostion;
    });
  }
}
const scrollEffect = new ScrollEffect();
export default scrollEffect;

/*
 * ホームページ用のJavaScript
 */

// npmパッケージの読み込み
import Splide from '@splidejs/splide';

/*
 * ヒーロースライダー
 */

class HeroSlider {
  constructor(selector) {
    this.selector = selector;
    this.option = {
      autoplay: true,
      pauseOnHover: false,
      pauseOnFocus: false,
      rewind: true,
      interval: 6000, // 自動再生の間隔
      speed: 3000, // スライドする時間
      arrows: false,
      pagination: true
    };
    this.init();
  }

  init() {
    this.heroSlider = document.getElementById(this.selector);
    if (!this.heroSlider) return;
    this.splide = new Splide(`#${this.selector}`, this.option);
    this.splide.mount();
  }
}

// インスタンス化して初期化
const heroSlider = new HeroSlider('js-heroSlider');

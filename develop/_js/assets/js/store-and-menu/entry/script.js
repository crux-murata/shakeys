/*
 * 店舗・メニュー紹介詳細用のJavaScript
 */

// npmパッケージの読み込み
import Splide from '@splidejs/splide';

// 汎用モジュールの読み込み
import tabContents from '~/_modules/_tab-contents.js';

/*
 * ヒーロースライダー
 */
class HeroSlider {
  constructor(selector) {
    this.selector = selector;
    this.option = {
      pauseOnHover: false,
      pauseOnFocus: false,
      interval: 6000,
      speed: 3000,
      autoplay: true,
      arrows: false,
      pagination: true,
      autoWidth: true,
      rewind: true,
      focus: 'center',
      gap: '2.5rem',
      padding: 'var(--page-gap)',
      breakpoints: {
        519: {
          autoWidth: false
        }
      }
    };
    this.init();
  }

  init() {
    if (!this.setupSlider()) return;
    this.splide = new Splide(`#${this.selector}`, this.option);
    this.splide.mount();
  }

  setupSlider() {
    this.heroSlider = document.getElementById(this.selector);
    if (!this.heroSlider) return false;

    this.slides = this.heroSlider.querySelectorAll('.splide__slide');
    if (this.slides.length > 1) {
      this.option.type = 'loop';
    }
    return true;
  }
}

// インスタンス化して初期化
const heroSlider = new HeroSlider('js-heroSlider');

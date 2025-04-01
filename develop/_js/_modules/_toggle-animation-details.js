/*
 * HTMLのdetails要素の開閉をアニメーション
 *
 * HTML構造
 * <details class="js-details">
 *   <summary>見出し</summary>
 *   <div class="content">
 *     <div class="content_inner">
 *       <p>コンテンツ</p>
 *     </div>
 *   </div>
 * </details>
 *
 * CSS設定
 * .content に overflow: hidden; を設定する
 * .content_inner に padding を設定する
 */

class ToggleAnimationDetails {
  #trrigerSelector;
  #detailsList;
  #defaults;
  #options;
  #isAnimating;
  constructor(config) {
    this.#trrigerSelector = '.js-details';
    this.#detailsList = document.querySelectorAll(this.#trrigerSelector);
    this.#defaults = {
      animationTiming: {
        duration: 400,
        easing: 'ease-in-out'
      },
      openClass: 'is-open'
    };
    this.#options = { ...this.#defaults, ...config };
    this.#isAnimating = false;
    this.#init();
  }

  #init() {
    for (const details of this.#detailsList) {
      this.#addClickEventSummary(details);
    }
  }

  // トリガー要素にクリックイベントを設定
  #addClickEventSummary(details) {
    const summary = details.querySelector('summary');
    const content = details.querySelector('summary + *');
    summary.addEventListener('click', (e) => {
      e.preventDefault();
      // アニメーション中だったらリターン（連打防止）
      if (this.#isAnimating) return;

      const animationTiming = {
        ...this.#options.animationTiming,
        ...(details.dataset.animationTiming
          ? JSON.parse(details.dataset.animationTiming)
          : {})
      };

      // 閉じる
      if (details.open) {
        details.classList.toggle(this.#options.openClass);
        const closingAnimation = content.animate(
          this.#closingAnimationKeyframes(content),
          animationTiming
        );
        this.#isAnimating = true;
        closingAnimation.onfinish = () => {
          details.removeAttribute('open');
          this.#isAnimating = false;
        };
      }
      // 開く
      else {
        details.setAttribute('open', 'true');
        details.classList.toggle(this.#options.openClass);
        const openingAnimation = content.animate(
          this.#openingAnimationKeyframes(content),
          animationTiming
        );
        this.#isAnimating = true;
        openingAnimation.onfinish = () => {
          this.#isAnimating = false;
        };
      }
    });
  }

  // 閉じるときのキーフレーム
  #closingAnimationKeyframes(content) {
    return [
      {
        height: content.offsetHeight + 'px'
      },
      {
        height: 0
      }
    ];
  }

  // 開くときのキーフレーム
  #openingAnimationKeyframes(content) {
    return [
      {
        height: 0
      },
      {
        height: content.offsetHeight + 'px'
      }
    ];
  }
}
export default ToggleAnimationDetails;

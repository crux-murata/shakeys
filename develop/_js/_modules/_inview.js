/*
 * 画面と要素が交差したらclassを付与
 * htmlのdata属性で設定
 *
 * 単一設定（js-inview）のオプション
 * data-inview-animation：アニメーションの名前
 * data-inview-delay：要素が見えてからの表示タイミング（ミリ秒）
 * data-inview-options：Intersection Observerのオプション（オブジェクト）
 * data-inview-toggle：交差するごとに表示・非表示を繰り返す（値なし）
 * data-inview-trigger：表示と同時に特定の要素（CSSセレクタで指定）にclass（is-inview）を付与
 *
 * 複数設定
 * アニメーションさせたい要素の親要素（js-inviews）のオプション
 * data-inview-targets-animation：アニメーションさせたい子要素に設定するアニメーション名
 * data-inview-delay：要素が見えてからの表示タイミング（ミリ秒）
 * data-inview-delay-loop：アニメーションさせたい子要素を連続して表示するタイミング（ミリ秒）
 * data-inview-options：Intersection Observerのオプション（オブジェクト）
 * data-inview-toggle：交差するごとに表示・非表示を繰り返す
 *
 * アニメーションさせたい要素に設定する
 * data-inview-target：アニメーションさせたい子要素に設定
 *
 * 複数設定済みでもアニメーションさせたい子要素に
 * 単一設定と同じdata属性（6～10行目）を設定することで上書きできます
 */

class Inview {
  #defaults;
  #options;
  #inviewList;
  #inviewsList;
  constructor(config) {
    this.#defaults = {
      inviewSelector: '.js-inview',
      inviewsSelector: '.js-inviews',
      activeClass: 'is-inview',
      rootMargin: '0px'
    };
    this.#options = { ...this.#defaults, ...config };
    this.#inviewList = document.querySelectorAll(this.#options.inviewSelector);
    this.#inviewsList = document.querySelectorAll(
      this.#options.inviewsSelector
    );
    this.#init();
  }

  #init() {
    this.#single();
    this.#multiple();
  }

  // 単一要素を表示
  #single() {
    for (const target of this.#inviewList) {
      const callback = (entries) => {
        for (const entry of entries) {
          const isInviewToggle = target.dataset.inviewToggle === '';
          // 画面と要素が交差
          if (entry.isIntersecting) {
            this.#show(target);
            this.#showTrigger(target);
            // target.dataset.inviewToggle属性がない場合
            // 表示後は監視を解除
            if (!isInviewToggle) {
              observer.unobserve(target);
            }
          }
          // target.dataset.inviewToggle属性がある場合
          // 画面内から消えたら要素を非表示
          if (!entry.isIntersecting && isInviewToggle) {
            this.#hide(target);
          }
        }
      };
      const observer = new IntersectionObserver(
        callback,
        this.#getOptions(target)
      );
      observer.observe(target);
    }
  }

  // 複数要素を表示
  #multiple() {
    for (const inviewsItem of this.#inviewsList) {
      const inviewTargets = inviewsItem.querySelectorAll('[data-inview-target]')
        .length
        ? inviewsItem.querySelectorAll('[data-inview-target]')
        : inviewsItem.querySelectorAll('[data-inview-animation]');

      for (const target of inviewTargets) {
        this.#setAnimation(target);
        const inviewsTarget = inviewsItem.dataset.inviewDelayLoop
          ? inviewsItem
          : target;

        const callback = (entries) => {
          entries.forEach((entry, index) => {
            // 画面と要素が交差
            if (entry.isIntersecting) {
              // inview-delay-loopが設定されていたら
              if (inviewsItem.dataset.inviewDelayLoop) {
                inviewTargets.forEach((item, index) => {
                  this.#show(item, index);
                  this.#showTrigger(item);
                });
              }
              // inview-delay-loop設定なし
              else {
                this.#show(target, index);
                this.#showTrigger(target);
              }
              // target.dataset.inviewToggle属性がない場合
              // 表示後は監視を解除
              if (!this.#isInviewToggle(target)) {
                observer.unobserve(target);
              }
            }
            // target.dataset.inviewToggle属性がある場合
            // 画面内から消えたら要素を非表示
            if (!entry.isIntersecting && this.#isInviewToggle(target)) {
              this.#hide(target);
            }
          });
        };
        const observer = new IntersectionObserver(
          callback,
          this.#getOptions(inviewsTarget)
        );
        observer.observe(target);
      }
    }
  }

  // アニメーション対象となる子要素に
  // アニメーション設定用のdata属性を付与
  #setAnimation(el) {
    const closest = el.closest(this.#options.inviewsSelector);
    if (!el.dataset.inviewAnimation && closest.dataset.inviewTargetsAnimation) {
      el.dataset.inviewAnimation = closest.dataset.inviewTargetsAnimation;
    }
  }

  // 交差するごとに表示・非表示を繰り返す
  #isInviewToggle(el) {
    const closest = el.closest(this.#options.inviewsSelector);
    if (
      el.dataset.inviewToggle === '' ||
      (closest && closest.dataset.inviewToggle === '')
    ) {
      return true;
    }
  }

  // Intersection Observer のオプションを返す
  #getOptions(el) {
    const closest = el.closest(this.#options.inviewsSelector);
    let options = null;
    if (el.dataset.inviewOptions) {
      options = el.dataset.inviewOptions;
    } else if (closest && closest.dataset.inviewOptions) {
      options = closest.dataset.inviewOptions;
    }
    return options ? JSON.parse(options) : this.#options;
  }

  // 要素が見えてからの表示タイミング（ミリ秒）を返す
  #getDelay(el, index) {
    const closest = el.closest(this.#options.inviewsSelector);
    // 単一要素を表示
    if (el.dataset.inviewDelay) {
      return el.dataset.inviewDelay;
    }
    // 複数要素を表示
    if (closest) {
      // 親要素にdata-inview-delay-loop属性あり
      if (closest.dataset.inviewDelayLoop) {
        // 親要素にdata-inview-delay属性あり
        if (closest.dataset.inviewDelay) {
          if (index === 0) {
            return closest.dataset.inviewDelay;
          }
          return (
            closest.dataset.inviewDelayLoop * index +
            parseInt(closest.dataset.inviewDelay)
          );
        }
        // 親要素にdata-inview-delay属性なし
        return closest.dataset.inviewDelayLoop * index;
      }
      // 親要素にdata-inview-delay属性あり
      if (closest.dataset.inviewDelay) {
        return closest.dataset.inviewDelay;
      }
    }
  }

  // 要素にclassを付与して表示させる
  #show(el, index) {
    const duration = this.#getDelay(el, index);
    let startTime = null;
    const timer = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.floor(currentTime - startTime);
      if (progress < duration) {
        window.requestAnimationFrame(timer);
      } else {
        el.classList.add(this.#options.activeClass);
      }
    };
    window.requestAnimationFrame(timer);
  }

  // 要素のclassを削除して非表示にする
  #hide(el) {
    el.classList.remove(this.#options.activeClass);
  }

  // 要素の表示と同時に指定した要素にclassを付与して表示させる
  #showTrigger(el) {
    if (el.dataset.inviewTrigger) {
      const triggers = document.querySelectorAll(el.dataset.inviewTrigger);
      for (const trigger of triggers) {
        this.#show(trigger);
      }
    }
  }
}
const inview = new Inview();
export default inview;

/*
 * 画像名のサフィックスを変更
 */

class ReplaceSrc {
  constructor() {
    this.targets = document.querySelectorAll('.js-replaceSrc');
  }

  init(before, after) {
    for (const target of this.targets) {
      const originalSrc = target.getAttribute('src');
      const replaceSrc = originalSrc.replace(
        new RegExp(`${before}\\.([a-zA-Z]{3,4})(\\?.+)?$`),
        `${after}.$1$2`
      );
      target.setAttribute('src', replaceSrc);
    }
  }
}
const replaceSrc = new ReplaceSrc();
export default replaceSrc;

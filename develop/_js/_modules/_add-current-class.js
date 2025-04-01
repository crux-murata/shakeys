/*
 * 現在のページのa要素、画像にclassを付与
 */

class AddCurrentClass {
  constructor() {
    this.anchorSelector = 'a[href]';
    this.currentImageSelector = '.js-currentImg';
    this.selfLinkClass = 'is-current';
    this.parentsLinkClass = 'is-parents';
    this.suffix = '_cr';
    this.imageExts = 'jpg|png|svg|webp';
    this.init();
  }

  init() {
    const url = this.deleteHashQUery(location.href);
    const anchorList = document.querySelectorAll(this.anchorSelector);
    for (const anchor of anchorList) {
      const href = this.deleteHashQUery(anchor.getAttribute('href'));
      const anchorAbsolutePath = new URL(href, window.location.href).href;
      // 外部リンクならスキップ
      if (/^https?:\/\//i.test(href)) continue;

      // 現在のページにリンク
      if (url === anchorAbsolutePath) {
        this.addSelfLinkClass(anchor);
      }
      // 親ディレクトリにリンク
      else if (url.search(anchorAbsolutePath) >= 0) {
        this.addParentsLinkClass(anchor);
      }
    }
  }

  // パスからハッシュとクエリパラメータを削除
  deleteHashQUery(path) {
    return path.replace(/(\?.*|#.*)$/, '');
  }

  // 現在のページにリンクしていたらclassを付与
  addSelfLinkClass(anchor) {
    anchor.classList.add(this.selfLinkClass);
    this.addImageSuffix(anchor);
  }

  // 親ディレクトリにリンクしていたらclassを付与
  addParentsLinkClass(anchor) {
    anchor.classList.add(this.parentsLinkClass);
    this.addImageSuffix(anchor);
  }

  // 画像のファイル名に接尾辞（suffix）を付与
  addImageSuffix(anchor) {
    const imgList = anchor.querySelectorAll(this.currentImageSelector);
    for (const img of imgList) {
      const originalSrc = img.getAttribute('src');
      const currentSrc = originalSrc.replace(
        new RegExp(`(${this.suffix})?(.(${this.imageExts}))$`),
        this.suffix + '$2'
      );
      img.setAttribute('src', currentSrc);
    }
  }
}
const addCurrentClass = new AddCurrentClass();
export default addCurrentClass;

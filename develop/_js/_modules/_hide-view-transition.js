/*
 * View Transition APIの対象がページにない場合、それを非表示にするクラス
 */
class HideViewTransition {
  constructor() {
    this.storedTransitionNames = JSON.parse(
      sessionStorage.getItem('transitionNames') || '[]'
    );
    this.init();
  }

  init() {
    this.hideUnmatchedTransitionGroups();
  }

  hideTransitionGroup(name) {
    // スタイル要素を作成し、特定のView Transitionのビュー・トランジショングループを非表示にするCSSを追加
    const style = document.createElement('style');
    style.textContent = `
      ::view-transition-group(${name}) {
        display: none;
      }
    `;
    document.head.appendChild(style);
  }

  // 現在のページで使用されていないトランジショングループを非表示にする
  hideUnmatchedTransitionGroups() {
    const elementsWithStyle = document.querySelectorAll('[style]');
    const pageTransitionNames = [];
    // 各要素のカスタムCSSプロパティ(--transition-name)をチェック
    elementsWithStyle.forEach((element) => {
      const computedStyle = getComputedStyle(element);
      const pageTransitionName = computedStyle
        .getPropertyValue('view-transition-name')
        .trim();
      if (pageTransitionName) {
        pageTransitionNames.push(pageTransitionName);
      }
    });
    // 保存されたView Transitionの中で、現在のページに存在しないものを見つける
    const unUsedTransitionNames = this.storedTransitionNames.filter((name) => {
      return !pageTransitionNames.includes(name);
    });
    unUsedTransitionNames.forEach(this.hideTransitionGroup);
    // 現在のページのView Transitionリストをセッションストレージに保存
    sessionStorage.setItem(
      'transitionNames',
      JSON.stringify(pageTransitionNames)
    );
  }
}

const hideViewTransition = new HideViewTransition();
export default hideViewTransition;

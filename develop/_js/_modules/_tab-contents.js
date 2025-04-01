/*
 * タブコンテンツ
 *
 * <section class="tab">
 *   <h2 class="tab_heading" id="tabHeading">タブの見出し</h2>
 *   <div class="js-tabContents">
 *     <div role="tablist" aria-labelledby="tabHeading">
 *       <button class="js-hover" id="tab01" type="button" role="tab" aria-selected="true" aria-controls="tabpanel01">タブ01</button>
 *       <button class="js-hover" id="tab02" type="button" role="tab" aria-selected="false" aria-controls="tabpanel02" tabindex="-1">タブ02</button>
 *       <button class="js-hover" id="tab03" type="button" role="tab" aria-selected="false" aria-controls="tabpanel03" tabindex="-1">タブ03</button>
 *     </div>
 *     <div id="tabpanel01" role="tabpanel" tabindex="0" aria-labelledby="tab01">
 *       <p>タブパネル01</p>
 *     </div>
 *     <div class="is-hide" id="tabpanel02" role="tabpanel" tabindex="0" aria-labelledby="tab02">
 *       <p>タブパネル02</p>
 *     </div>
 *     <div class="is-hide" id="tabpanel03" role="tabpanel" tabindex="0" aria-labelledby="tab03">
 *       <p>タブパネル03</p>
 *     </div>
 *   </div>
 * </section>
 */

class TabContents {
  #selector;
  #tabContentsList;
  #hideClassName;

  constructor(selector = '.js-tabContents') {
    this.#selector = selector;
    this.#tabContentsList = document.querySelectorAll(this.#selector);
    if (this.#tabContentsList.length === 0) return;
    this.#hideClassName = 'is-hide';
    this.#init();
  }

  #init() {
    this.#tabContentsList.forEach((tabContents) => {
      const tabs = tabContents.querySelectorAll('[role="tab"]');
      tabs.forEach((tab) => {
        tab.addEventListener('click', this.#handleClick);
        tab.addEventListener('keydown', this.#handleKeydown);
      });
    });
  }

  // タブボタンをクリック
  #handleClick = (e) => {
    const target = e.target.closest('[role="tab"]');
    const tabContents = target.closest(this.#selector);
    const tablist = target.closest('[role="tablist"]');
    const tabPanelId = target.getAttribute('aria-controls');
    this.#updateTabSelection(tablist, target);
    this.#updateTabPanels(tabContents, tabPanelId);
  };

  // タブボタンフォーカス時、左右矢印キー（← →）の制御
  #handleKeydown = (e) => {
    const target = e.target.closest('[role="tab"]');
    const tablist = target.closest('[role="tablist"]');
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const currentIndex = tabs.indexOf(target);
    let newIndex;
    switch (e.key) {
      case 'ArrowRight':
        newIndex = (currentIndex + 1) % tabs.length;
        tabs[newIndex].focus();
        break;
      case 'ArrowLeft':
        newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        tabs[newIndex].focus();
        break;
      default:
        return;
    }
    const tabPanelId = tabs[newIndex].getAttribute('aria-controls');
    const tabContents = target.closest(this.#selector);
    this.#updateTabSelection(tablist, tabs[newIndex]);
    this.#updateTabPanels(tabContents, tabPanelId);
  };

  // 選択状態のタブボタンを更新
  #updateTabSelection(tablist, target) {
    tablist.querySelectorAll('[role="tab"]').forEach((tab) => {
      const isSelected = tab === target;
      tab.setAttribute('aria-selected', isSelected);
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });
  }

  // 表示するタブパネルを更新
  #updateTabPanels(tabContents, tabPanelId) {
    // すべてを非表示
    tabContents
      .querySelectorAll('[role="tabpanel"]')
      .forEach((tabpanel) => tabpanel.classList.add(this.#hideClassName));
    // アクティブなタブパネルを表示
    tabContents
      .querySelector(`#${tabPanelId}`)
      .classList.remove(this.#hideClassName);
  }
}
const tabContents = new TabContents();
export default tabContents;

/*
 * Event Delegationを実装
 * @param {Node}     root イベントの起点となる祖先要素
 * @param {String}   eventType イベントタイプ
 * @param {Selector} selector イベントの発生原となるセレクタ
 * @param {Function} listener イベントリスナー
 *
 * delegateEvent(root, eventType, selector, (e, el) => {
 *   処理…
 * })
 */

const isMatches = (el, selector) => {
  return el.matches(selector);
};
const delegateEvent = (root, eventType, selector, listener) => {
  root.addEventListener(
    eventType,
    function (e) {
      let el = e.target;
      while (el && el !== root) {
        if (isMatches(el, selector)) {
          listener.call(el, e, el);
          break;
        }
        el = el.parentNode;
      }
    },
    false
  );
};
export default delegateEvent;

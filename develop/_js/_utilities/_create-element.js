/*
 * HTML要素を生成
 * @param {String} tagName  挿入したいタグ名
 * @param {Object} attrObj  設定したい属性
 * @param {Object} styleObj 設定したいスタイル
 * @return {Node} 生成した要素
 *
 * createElement(tagName, attrObj, styleObj)
 * createElement(tagName, attrObj, styleObj).text('テキスト')
 * createElement(tagName, attrObj, styleObj).html('<p>テキスト</</p>')
 */

import setStyles from './_set-styles.js';

const createElement = (tagName, attrObj, styleObj) => {
  const el = document.createElement(tagName);
  if (attrObj) {
    for (const attr in attrObj) {
      el.setAttribute(attr, attrObj[attr]);
    }
  }
  if (styleObj) {
    setStyles(el, styleObj);
  }
  el.text = (str) => {
    if (el.innerText !== undefined) {
      el.innerText = str;
    } else if (el.textContent !== undefined) {
      el.textContent = str;
    }
    return el;
  };
  el.html = (htmlstr) => {
    el.innerHTML = htmlstr;
    return el;
  };
  return el;
};
export default createElement;

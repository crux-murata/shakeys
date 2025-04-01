/*
 * HTML要素にstyle属性を設定
 * @param {Node}   target   設定したい要素
 * @param {Object} styleObj 設定したいスタイル
 *
 * setStyles(target, styleObj)
 */

const setStyles = (target, styleObj) => {
  for (const prop in styleObj) {
    if (Object.prototype.hasOwnProperty.call(styleObj, prop)) {
      const arr = prop.split('-');
      let cc = arr[0];
      for (let i = 1; i < arr.length; i++) {
        cc += arr[i].charAt(0).toUpperCase() + arr[i].substring(1);
      }
      target.style[cc] = styleObj[prop];
    }
  }
};
export default setStyles;

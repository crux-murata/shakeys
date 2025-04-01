/*
 * debounce
 * 繰り返し大量に発生する処理が終わった時に最後の1回だけ実行する
 * 利用例：ウィンドウのリサイズイベント
 *
 * @param {Function} callback 実行したい処理
 * @param {Number}   delay    遅延時間（初期値は200ミリ秒）
 *
 * addEventListener('resize', debounce(callback, delay))
 *
 */

const debounce = (callback, delay = 200) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
};
export default debounce;

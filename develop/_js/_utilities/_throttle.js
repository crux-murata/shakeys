/*
 * throttle
 * 繰り返し大量に発生する処理を一定間隔で間引く
 * 利用例：ウィンドウのスクロールイベント
 *
 * @param {Function} callback   実行したい処理
 * @param {Number}   delay      遅延時間（初期値は200ミリ秒）
 * @param {Boolean}  noTrailing 連続処理が終わる時にコールバック関数を実行しない
 *
 * addEventListener('resize', throttle(callback, delay))
 *
 */

const throttle = (callback, delay = 200, noTrailing) => {
  let lastCall = 0;
  let timeoutId;

  return (...args) => {
    const now = new Date().getTime();
    if (now - lastCall >= delay) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      callback.apply(this, args);
      lastCall = now;
    } else if (!noTrailing) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        callback.apply(this, args);
        lastCall = new Date().getTime();
      }, delay);
    }
  };
};
export default throttle;

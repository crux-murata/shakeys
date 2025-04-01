/*
 * イベントリスナーを複数同時に設定
 * @param {Node}     target     イベントを実行する要素
 * @param {String}   eventTypes  イベントタイプの名前を半角スペース区切りで指定
 * @param {Function} listener   イベントリスナー
 *
 * addMultipleEventListener(target, eventTypes, listener)
 */

const addMultipleEventListener = (target, eventTypes, listener) => {
  const events = eventTypes.split(' ');
  events.forEach((event) => target.addEventListener(event, listener, false));
};
export default addMultipleEventListener;

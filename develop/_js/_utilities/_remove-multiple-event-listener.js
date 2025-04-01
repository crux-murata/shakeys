/*
 * イベントリスナーを複数同時に削除
 * @param {Node}     target     イベントを実行する要素
 * @param {String}   eventTypes  イベントタイプの名前を半角スペース区切りで指定
 * @param {Function} listener   イベントリスナー
 *
 * removeMultipleEventListener(target, eventTypes, listener)
 */

const removeMultipleEventListener = (target, eventTypes, listener) => {
  const events = eventTypes.split(' ');
  events.forEach((event) => target.removeEventListener(event, listener, false));
};
export default removeMultipleEventListener;

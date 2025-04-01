/*
 * Service Workerの登録
 */

const registerServiceWorker = (() => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/service-worker.js', { scope: '/' })
      .then((reg) => {
        // console.log('登録に成功しました。 Scope は ' + reg.scope)
        reg.onupdatefound = () => {
          reg.update();
        };
      })
      .catch((err) => {
        // console.log('登録に失敗しました。' + err)
      });
  }
})();
export default registerServiceWorker;

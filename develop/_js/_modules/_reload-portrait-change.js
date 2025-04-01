/*
 * ランドスケープからポートレートに変更した時に
 * ページを再読み込み
 */

class ReloadPortraitChange {
  init() {
    window.addEventListener('orientationchange', () => {
      if (window.innerWidth < window.innerHeight) {
        location.reload();
      }
    });
  }
}
const reloadPortraitChange = new ReloadPortraitChange();
reloadPortraitChange.init();
export default reloadPortraitChange;

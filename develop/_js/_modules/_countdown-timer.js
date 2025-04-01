/*
 * 指定日時までの残り時間を表示
 *
 * HTMLのdata属性に指定日時を設定（省略化）
 * <p class="js-countdownTimer" data-endtime="yyyy-mm-dd-hh-mm-ss"></p>
 */

class CountdownTimer {
  constructor(selector = '.js-countdownTimer') {
    this.countdownTimerList = document.querySelectorAll(selector);
    if (this.countdownTimerList.length > 0) {
      this.init();
    }
  }

  init() {
    for (const countdownTimer of this.countdownTimerList) {
      this.setRemainingTime(countdownTimer);
      const intervalId = setInterval(() => {
        if (!this.setRemainingTime(countdownTimer)) {
          clearInterval(intervalId);
        }
      }, 1000);
    }
  }

  /*
   * 残り時間をHTMLに表示
   * @param {HTMLElement} countdownTimer 残り時間を表示するHTML
   */
  setRemainingTime(countdownTimer) {
    const endtime = countdownTimer.dataset.endtime;

    // HTMLにdata属性が設定されていない場合は抜ける
    if (!endtime) return false;

    const now = new Date();
    const goal = this.getGoalDate(endtime);

    // 指定した時間が今より昔だったら抜ける
    if (goal <= now) return false;

    const restMillisecond = goal.getTime() - now.getTime();
    const day = Math.floor(restMillisecond / 1000 / 60 / 60 / 24);
    const hours = Math.floor(restMillisecond / 1000 / 60 / 60) % 24;
    const minutes = Math.floor(restMillisecond / 1000 / 60) % 60;
    const seconds = Math.floor(restMillisecond / 1000) % 60;

    countdownTimer.innerHTML = `
      <span><em>${this.zeroNum(day)}</em>日</span>
      <span><em>${this.zeroNum(hours)}</em>時間</span>
      <span><em>${this.zeroNum(minutes)}</em>分</span>
      <span><em>${this.zeroNum(seconds)}</em>秒</span>
    `;

    return true;
  }

  /*
   * HTMLのdata属性の文字列を日付オブジェクトに変換
   * @param {string} endtime 目的時間を指定したHTMLのdata属性（yyyy-mm-dd-hh-mm-ss）
   * @return {object} 目的時間の日付オブジェクト
   */
  getGoalDate(endtime) {
    const [
      endYear,
      endMonth = 1,
      endDay = 1,
      endHours = 0,
      endMinutes = 0,
      endSeconds = 0
    ] = endtime.split('-').map((num) => parseInt(num, 10));
    return new Date(
      endYear,
      endMonth - 1, // JavaScriptでは月が0始まり
      endDay,
      endHours,
      endMinutes,
      endSeconds
    );
  }

  /*
   * 先頭に0をつけた文字列化した時間を返す
   * @param {number} num 残りの日、時間、分、秒
   * @return {string} 残りの日、時間、分、秒
   */
  zeroNum(num) {
    return String(num).padStart(2, '0');
  }
}
const countdownTimer = new CountdownTimer();
export default countdownTimer;

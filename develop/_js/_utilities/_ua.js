/*
 * ユーザーエージェントを取得
 */

const ua = {
  Firefox: window.sidebar,
  Opera: window.opera,
  Webkit:
    !document.uniqueID &&
    !window.opera &&
    !window.sidebar &&
    window.localStorage &&
    typeof window.orientation === 'undefined',
  Mobile: typeof window.orientation !== 'undefined',
  iPad: navigator.userAgent.indexOf('iPad') > 0,
  iPhone: navigator.userAgent.indexOf('iPhone') > 0,
  iPod: navigator.userAgent.indexOf('iPod') > 0,
  iOS:
    navigator.userAgent.indexOf('iPad') > 0 ||
    navigator.userAgent.indexOf('iPhone') > 0 ||
    (navigator.userAgent.indexOf('macintosh') > 0 && 'ontouchend' in document),
  androidTablet:
    navigator.userAgent.indexOf('Android') > 0 &&
    navigator.userAgent.indexOf('Mobile') === -1,
  androidPhone:
    navigator.userAgent.indexOf('Android') > 0 &&
    navigator.userAgent.indexOf('Mobile') > 0
};
export default ua;

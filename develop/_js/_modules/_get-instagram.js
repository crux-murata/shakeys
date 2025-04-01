/*
 * Instagramを取得
 * @param {String} targetId   Instagramを埋め込みたい要素のID名
 * @param {Object} apiParams  Instagram Graph API のオプションをオブジェクトで設定
 * @param {String} errorHTML  エラー時に表示させるHTML
 */
/*
  使用例
  const getInstagram = new GetInstagram(
    'js-instagram',
    {
      accessToken: 'aaaaaaaaaaaaaaaa',
      id: '00000000000000000',
      count: 10
    },
    `
      <div class="instagramError">
        <p class="instagramError_text">Instagramの読み込みに失敗しました。</p>
      </div>
    `
  )
  getInstagram.init()
*/

export default class GetInstagram {
  constructor(targetId, apiParams, errorHTML) {
    this.target = document.getElementById(targetId);
    this.apiParams = apiParams;
    this.apiEndpoints = `https://graph.facebook.com/v9.0/${this.apiParams.id}?fields=name%2Cmedia.limit(${this.apiParams.count})%7Bcaption%2Clike_count%2Cmedia_url%2Cpermalink%2Ctimestamp%2Cthumbnail_url%2Cmedia_type%2Cusername%7D&access_token=${this.apiParams.accessToken}`;
    this.errorHTML = errorHTML;
  }

  init() {
    this.appendLoader();
    // APIからJSONデータを取得する
    fetch(this.apiEndpoints)
      .catch((e) => {
        throw Error(e);
      })
      .then(this.handleErrors.bind(this))
      .then((response) => response.json())
      .then((result) => {
        this.appendInstagramList(result);
      });
  }

  // ローダーを挿入
  appendLoader() {
    this.target.insertAdjacentHTML(
      'beforeend',
      `
        <div class="m-loader">
          <p class="m-loader_text">Instagramの読込中…</p>
        </div>
      `
    );
  }

  // インスタグラムリストを挿入
  appendInstagramList(jsonObj) {
    const data = jsonObj.media.data;
    let htmlStr = `<ul class="instagramList">`;
    for (const item of data) {
      const permalink = item.permalink;
      const url = item.thumbnail_url || item.media_url;
      htmlStr += `
        <li class="instagramList_item">
          <a href="${permalink}" target="_blank" rel="noopener"><img src="${url}"></a>
        </li>
      `;
    }
    this.target.innerHTML = htmlStr;
  }

  // エラー時の処理
  handleErrors(res) {
    if (res.ok) {
      return res;
    }
    if (this.errorHTML) {
      this.target.innerHTML = this.errorHTML;
    }
    switch (res.status) {
      case 400:
        throw Error('INVALID_TOKEN');
      case 401:
        throw Error('UNAUTHORIZED');
      case 500:
        throw Error('INTERNAL_SERVER_ERROR');
      case 502:
        throw Error('BAD_GATEWAY');
      case 404:
        throw Error('NOT_FOUND');
      default:
        throw Error('UNHANDLED_ERROR');
    }
  }
}

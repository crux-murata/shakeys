/*
 * Speculation Rules APIを動的に設定
 * ■prerender
 *  prerenderしたいURLをprerenderUrlsに配列で指定（※最大10個まで）
 * ■prefetch
 *  自ドメインへの内部リンクは全てprefetch対象
 *  prefetchしたくないURLはnoPrefetchUrlsに配列で指定
 *  ※Service Workerが有効な場合、prefetchは動かない。今後のchromeのアップデートで動くようになるとのこと。
 */
class SpeculationRulesGenerator {
  #allLinks;
  #prefetchLimit = 50;
  #currentOrigin = window.location.origin;
  #prerenderUrls = ['/'];
  #noPrefetchUrls = [];
  constructor() {
    this.#allLinks = Array.from(document.querySelectorAll('a[href]'));
    this.#noPrefetchUrls = [...this.#prerenderUrls, ...this.#noPrefetchUrls];
    this.#init();
  }

  #init() {
    if (
      HTMLScriptElement.supports &&
      HTMLScriptElement.supports('speculationrules')
    ) {
      this.#generateSpeculationRules();
    }
  }

  #generateSpeculationRules() {
    // ルート相対パス or httpsでリンクされている自分のサイト
    const linkUrls = () => {
      const filterLinkArray = this.#allLinks
        .map((link) => link.getAttribute('href'))
        .filter(
          (url) => url.startsWith('/') || url.startsWith(this.#currentOrigin)
        );
      return [...new Set(filterLinkArray)];
    };

    const prefetchUrls = () => {
      const urls = linkUrls();
      urls.length = this.#prefetchLimit;
      return urls.filter((url) => {
        return !this.#noPrefetchUrls.includes(url);
      });
    };

    const rules = {
      prerender: [
        {
          urls: this.#prerenderUrls
        }
      ],
      prefetch: [
        {
          urls: prefetchUrls()
        }
      ]
    };
    this.#appendScript(rules);
  }

  #appendScript(rules) {
    const script = document.createElement('script');
    script.type = 'speculationrules';
    script.textContent = JSON.stringify(rules, null, 2);
    document.body.appendChild(script);
  }
}

const speculationRulesGenerator = new SpeculationRulesGenerator();
export default speculationRulesGenerator;

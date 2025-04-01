/*
 * ディレクトリの深さを元にView Transitions APIのtypeを決める
 * ■役割
 * ページ遷移によって、viewTransitionのtypeを変更する。
 * 親ページ→子ページの場合「dive」
 * 子ページ→親ページの場合「rise」
 * 同一階層のページの場合「same」
 * ■親子関係のルール
 * 同階層に複数のHTMLファイルがある場合は、親をindex.htmlとする。
 * それ以外はディレクトリの深さによって、親子関係を決める。
 */

class PageTransition {
  constructor() {
    this.initializeEventListeners();
  }

  initializeEventListeners() {
    window.addEventListener('pagereveal', async (e) => {
      if (e.viewTransition) {
        const transitionType = this.determineTransitionType(
          navigation.activation.from,
          navigation.activation.entry
        );
        e.viewTransition.types.add(transitionType);
      }
    });
  }

  determineTransitionType(oldNavigationEntry, newNavigationEntry) {
    const getPathDepth = (url) => {
      const path = new URL(url).pathname;
      // パスを分割して、ディレクトリの深さを計算（空文字列の配列は除去）
      const depth = path.split('/').filter(Boolean).length;
      // ディレクトリかどうかを確認
      return path.endsWith('/') || path.endsWith('/index.html')
        ? depth
        : depth + 1;
    };

    const prevDepth = getPathDepth(oldNavigationEntry.url);
    const nextDepth = getPathDepth(newNavigationEntry.url);

    // ディレクトリ階層を比較して結果を返す
    if (prevDepth > nextDepth) {
      return 'dive';
    } else if (prevDepth < nextDepth) {
      return 'rise';
    }
  }
}

const pageTransition = new PageTransition();
export default pageTransition;

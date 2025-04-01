/* global mtapp mtappVars */
(function ($) {
  /*
   * 複製を有効化
   */
  mtapp.duplicateContent();

  // 詳細ページのカスタマイズ
  if (mtappVars.screen_id === 'edit-entry') {
    /*
     * フィールドの並び替え
     */
    mtapp.fieldSort({
      sort: 'title,customfield_cf_blank,customfield_cf_linkurl,customfield_cf_linkpdf'
    });
  }
})(jQuery);

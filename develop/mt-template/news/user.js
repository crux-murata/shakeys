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
      sort: 'title,permalink,excerpt,customfield_cf_news_image,customfield_cf_top_showflag,customfield_cf_linktype,text,customfield_cf_linkurl,customfield_cf_linkpdf'
    });

    /*
     * 詳細ページのタイプによってフィールドを出しわける
     */
    $(function () {
      const $linkType = $('#customfield_cf_linktype');
      const $linkUrl = $('#customfield_cf_linkurl-field');
      const $linkPdf = $('#customfield_cf_linkpdf-field');
      const $textField = $('#text-field');

      function updateVisibility() {
        const value = $linkType.val();
        switch (value) {
          case 'detail':
            $textField.css('display', 'block');
            $linkUrl.css('display', 'none');
            $linkPdf.css('display', 'none');
            break;
          case 'blank':
          case 'self':
            $textField.css('display', 'none');
            $linkUrl.css('display', 'block');
            $linkPdf.css('display', 'block');
            break;
          case 'none':
            $textField.css('display', 'none');
            $linkUrl.css('display', 'none');
            $linkPdf.css('display', 'none');
            break;
        }
      }

      if ($linkType.val() === 'detail') {
        $textField.css('display', 'block');
        $linkUrl.css('display', 'none');
        $linkPdf.css('display', 'none');
      } else {
        $textField.css('display', 'none');
      }
      $linkType[0].addEventListener('change', updateVisibility);
    });
  }
})(jQuery);

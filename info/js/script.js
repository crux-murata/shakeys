;(function ($) {
  ;({
    // 初期化
    init: function () {
      const self = this
      $(function () {
        self.showCopyMsg()
      })
    },

    // メッセージの表示
    showCopyMsg: function () {
      const $body = $('body')
      const $copyMsg = $(
        '<p class="copyMsg alert is-success">コピーしました</p>'
      )
      const clipboard = new Clipboard('.js-copy')
      const DELAY = 3000
      clipboard.on('success', function (e) {
        e.clearSelection()
        $body.append($copyMsg)
        $copyMsg.delay(DELAY).queue(function () {
          $copyMsg.remove()
        })
      })
    }
  }.init())
})(jQuery)

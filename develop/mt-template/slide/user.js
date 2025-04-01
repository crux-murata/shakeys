/**
 * ブログ記事・ウェブページ一括編集画面をソート可能にして、日付を自動変更する
 *
 * Updated: 2023/11/23
 *
 * @param {Object} options
 * @param {String} options.target 自動変更する日付の種類を指定。公開日'created_on'または更新日'modified_on'
 * @param {String} options.interval 自動に減らしていく間隔を指定。1日:'day'、1時間'hour'、1分'minute'、1秒'second'。
 * @param {Boolean} options.targetSort modified_on での並べ替えを無効にする場合は false を指定。
 * @param {Function} options.update 並べ替えが完了したときのイベントを設定。function(ev, ui){}
 * @constructor
 */
jQuery.MTAppSortableBatchEdit = function (options) {
  const $ = window.jQuery;
  const op = $.extend(
    {
      target: 'created_on',
      interval: 'day',
      targetSort: true,
      update: null
    },
    options
  );

  if (mtappVars.screen_id.indexOf('batch-edit-') === -1) {
    return;
  }

  const interval = {
    year: 32140800000,
    month: 2678400000,
    day: 86400000,
    hour: 3600000,
    minute: 60000,
    second: 1000
  };

  if (
    typeof op.interval === 'undefined' ||
    Object.prototype.hasOwnProperty.call(interval, op.interval) === false
  ) {
    op.interval = 'day';
  }

  const listingTableId = mtappVars.type + '-listing-table';
  const getDatetimeFormat = function (ts, itv) {
    const date = new Date(ts);
    const res = {
      year: date.getFullYear(),
      month: mtapp.zeroPad(date.getMonth() + 1, 2),
      day: mtapp.zeroPad(date.getDate(), 2),
      hour: itv === 'day' ? '00' : mtapp.zeroPad(date.getHours(), 2),
      minute:
        itv === 'day' || itv === 'hour'
          ? '00'
          : mtapp.zeroPad(date.getMinutes(), 2),
      second:
        itv === 'day' || itv === 'hour' || itv === 'minute'
          ? '00'
          : mtapp.zeroPad(date.getSeconds(), 2)
    };
    return (
      res.year +
      '-' +
      res.month +
      '-' +
      res.day +
      ' ' +
      res.hour +
      ':' +
      res.minute +
      ':' +
      res.second
    );
  };
  if (op.targetSort == true && op.target === 'modified_on') {
    const currentList = [];
    $(`#${listingTableId} tbody tr`).each(function () {
      const timeStr = $(this)
        .find('td.datetime:eq(1) input:text')
        .val()
        .replace(/ /, 'T');
      const date = new Date(timeStr);
      const ts = date.getTime();
      currentList.push({ ts, html: this.outerHTML });
    });
    mtapp.objectSort(currentList, 'ts', 'descend', 'numeric');
    let tbodyHtml = '';
    for (let i = 0, l = currentList.length; i < l; i++) {
      tbodyHtml += currentList[i].html;
    }
    $(`#${listingTableId} tbody`).get(0).innerHTML = tbodyHtml;
  }
  $(`#${listingTableId}`)
    .find('tr')
    .css({ cursor: 'move' })
    .end()
    .find('tbody')
    .sortable({
      items: 'tr',
      cursor: 'move',
      placeholder: 'mtapp-state-highlight',
      start: function (ev, ui) {
        $(ui.placeholder)
          .height($(ui.item).height())
          .css('background-color', '#FFFBE6');
      },
      sort: function (ev, ui) {
        ui.item.css({
          'background-color': '#F6F1E1',
          border: '1px solid #CACACA'
        });
      },
      stop: function (ev, ui) {
        ui.item.css({
          'background-color': 'inherit',
          border: 'none'
        });
      },
      update: function (ev, ui) {
        if (typeof op.update === 'function') {
          op.update(ev, ui);
        } else if (op.target == 'created_on' || op.target == 'modified_on') {
          const n = op.target == 'created_on' ? 0 : 1;
          const date = new Date();
          const ts = date.getTime();
          $('#' + mtappVars.type + '-listing-table tbody tr').each(
            function (i) {
              const _ts = ts - (i + 1) * (interval[op.interval] - 0);
              $(this)
                .find('td.datetime:eq(' + n + ') input:text')
                .val(getDatetimeFormat(_ts, op.interval));
            }
          );
        }
      }
    });
};
jQuery.MTAppSortableBatchEdit({
  target: 'created_on',
  update: null
});

// ここまでMTAppJQueryのサンプルコード
/* global mtapp mtappVars */
(function ($) {
  /*
   * 複製を有効化
   */
  mtapp.duplicateContent();
})(jQuery);

/* global mtapp mtappVars */
(function ($) {
  /*
   * 複製を有効化
   */
  mtapp.duplicate();

  if (mtappVars.screen_id === 'edit-entry') {
    /*
     * トップスライド
     */
    mtapp.multiField({
      version: 3,
      id: 'customfield_cf_slide',
      showViewRawDataButton: true,
      label: 'トップスライド',
      fieldBlocks: {
        image: {
          type: 'image',
          label: '画像',
          data: { id: '', url: '', thumbnail: '', alt: '' }
        }
      },
      fieldGroups: [['image']]
    });

    /*
     * 店舗情報詳細フィールド
     */

    mtapp.multiField({
      version: 3,
      id: 'customfield_cf_shop_info',
      showViewRawDataButton: true,
      label: '店舗情報詳細',
      fieldBlocks: {
        // 基本フィールド
        heading: {
          type: 'text',
          label: '見出し',
          description: '',
          data: ''
        },
        body: {
          type: 'tinymce',
          label: '本文',
          data: ''
        },
        list: {
          type: 'multi-column',
          label: '店舗情報詳細項目',
          description: '',
          data: {},
          columns: [
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['heading']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['body']
            }
          ]
        }
      },
      fieldGroups: [['list']]
    });

    /*
     * ボタンリスト
     */
    const createButtonFieldConfig = (id, label, telFlag) => ({
      version: 3,
      id,
      showViewRawDataButton: true,
      label,
      fieldBlocks: {
        label: {
          type: 'text',
          label: '',
          description: 'ボタンのラベル表記',
          data: ''
        },
        url: {
          type: 'text',
          label: 'リンク',
          description: '',
          data: ''
        },
        asset: {
          type: 'asset',
          label: 'PDFファイル',
          data: { id: '', url: '' }
        },
        linktype: {
          type: 'checkbox',
          label: '画面遷移方法',
          description: '別ウィンドウで開く場合、チェックを入れてください',
          data: '',
          options: [{ label: '別ウィンドウ', data: '_blank' }]
        },
        linkurl: createMultiColumnButtonField('URLボタン', [
          'label',
          'url',
          'linktype'
        ]),
        linktel: createMultiColumnButtonField('電話', ['label', 'url']),
        fileupload: createMultiColumnButtonField('ファイルボタン', [
          'label',
          'asset',
          'linktype'
        ])
      },
      fieldGroups: [['linkurl', 'fileupload', ...(telFlag ? ['linktel'] : [])]]
    });

    const createMultiColumnButtonField = (label, fields) => ({
      type: 'multi-column',
      label,
      data: {},
      columns: fields.map((field) => ({
        col: 12,
        class: '',
        label: '',
        description: '',
        fields: [field]
      }))
    });

    // 大ボタン
    mtapp.multiField(
      createButtonFieldConfig(
        'customfield_cf_large_button',
        'ボタンリスト（大）',
        true
      )
    );

    // 小ボタン
    mtapp.multiField(
      createButtonFieldConfig(
        'customfield_cf_small_button',
        'ボタンリスト（小）',
        true
      )
    );

    // 【メニュー内】大ボタン
    mtapp.multiField(
      createButtonFieldConfig(
        'customfield_cf_large_menu_button',
        '【メニュー内】大ボタン',
        false
      )
    );

    // 【メニュー内】小ボタン
    mtapp.multiField(
      createButtonFieldConfig(
        'customfield_cf_small_menu_button',
        '【メニュー内】小ボタン',
        false
      )
    );

    /*
     * バイキングメニュー
     */

    mtapp.multiField({
      version: 3,
      id: 'customfield_cf_viking',
      showViewRawDataButton: true,
      label: 'バイキングメニュー',
      fieldBlocks: {
        heading_en: {
          type: 'text',
          label: '英語見出し',
          description: '',
          data: ''
        },
        heading_ja: {
          type: 'text',
          label: '日本語見出し',
          description: '',
          data: ''
        },
        datetype: {
          type: 'text',
          label: '曜日タイプ',
          description: '',
          data: ''
        },
        start_time: {
          type: 'text',
          label: '開始時間',
          description: '',
          data: ''
        },
        end_time: {
          type: 'text',
          label: '終了時間',
          description: '',
          data: ''
        },
        reception_time: {
          type: 'text',
          label: '受付終了時間',
          description: '',
          data: ''
        },
        time_table: {
          type: 'table',
          label: '営業時間',
          data: [],
          fields: ['datetype', 'start_time', 'end_time', 'reception_time']
        },
        timelimit: {
          type: 'text',
          label: '○○分制',
          description: '数字のみ記載してください。',
          data: ''
        },
        age: {
          type: 'text',
          label: '年齢ラベル',
          data: ''
        },
        price: {
          type: 'text',
          label: '年齢料金',
          data: ''
        },
        age_price_table: {
          type: 'table',
          label: '年齢ラベル、料金',
          data: [],
          fields: ['age', 'price']
        },
        menu_caption: {
          type: 'tinymce',
          label: 'メニューキャプション',
          data: ''
        },
        caution: {
          type: 'tinymce',
          label: 'メニュー枠外注意書き',
          data: ''
        },
        viking_menu: {
          type: 'multi-column',
          label: 'バイキング',
          description: '',
          data: {},
          columns: [
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['heading_en']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['heading_ja']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['time_table']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['timelimit']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['age_price_table']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['menu_caption']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['caution']
            }
          ]
        }
      },
      fieldGroups: [['viking_menu']]
    });
    /*
     * メニュー
     */

    mtapp.multiField({
      version: 3,
      id: 'customfield_cf_menu',
      showViewRawDataButton: true,
      label: 'メニュー',
      fieldBlocks: {
        catch: {
          type: 'text',
          label: 'キャッチテキスト',
          description: '',
          data: ''
        },
        name: {
          type: 'textarea',
          label: 'メニューの名前',
          description: '',
          data: ''
        },
        image: {
          type: 'image',
          label: 'メニュー画像',
          description: '',
          data: { id: '', url: '', thumbnail: '', alt: '' }
        },
        menuBlock: {
          type: 'multi-column',
          label: 'メニューブロック',
          description: '',
          data: {},
          columns: [
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['catch']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['name']
            },
            {
              col: 12,
              class: '',
              label: '',
              description: '',
              fields: ['image']
            }
          ]
        }
      },
      fieldGroups: [['menuBlock']]
    });
    /*
     * テイクアウト
     */
    mtapp.multiField(
      createButtonFieldConfig('customfield_cf_takeout', 'テイクアウト', false)
    );

    /*
     * tinyMCEへ変換
     */

    mtapp.slideEditor('customfield_cf_shop_free');
    mtapp.slideEditor('customfield_cf_close_text');
    mtapp.slideEditor('customfield_cf_menu_caution');

    /*
     * タブ切り替え
     */

    mtapp.tabs({
      content: [
        {
          label: '基本情報',
          selector:
            '#customfield_cf_shop_img-field,#mtapp-mf-customfield_cf_slide,#customfield_cf_english_title-field'
        },
        {
          label: '店舗情報',
          selector:
            '#customfield_cf_shop_free-field,#customfield_cf_reservation-field,#mtapp-mf-customfield_cf_shop_info,#mtapp-mf-customfield_cf_large_button,#mtapp-mf-customfield_cf_small_button'
        },
        {
          label: 'メニュー',
          selector:
            '#customfield_cf_menu_caution-field,#mtapp-mf-customfield_cf_viking,#mtapp-mf-customfield_cf_large_menu_button,#mtapp-mf-customfield_cf_small_menu_button,#mtapp-mf-customfield_cf_menu,#mtapp-mf-customfield_cf_takeout,#customfield_cf_delivery_uber-field,#customfield_cf_delivery_demaecan-field,#customfield_cf_delivery_menu-field'
        },
        {
          label: '閉店',
          selector:
            '#customfield_cf_close-field,#customfield_cf_close_text-field'
        }
      ],
      pointer: '#title-field',
      method: 'after'
    });

    /*
     * フィールドの並び替え
     */
    mtapp.fieldSort({
      sort: 'title,permalink,excerpt'
    });
  }
})(jQuery);

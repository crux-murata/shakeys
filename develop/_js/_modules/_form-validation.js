/*
 * フォームのバリデーション
 */

class FormValidation {
  constructor() {
    this.form = document.getElementById('js-form');
    this.validateList = document.querySelectorAll('.js-validate');
    this.textFieldSelector = '[data-required], [data-validate]';
    this.checkGroupSelector = '[data-group-required]';
    this.errorMsgInsertSelector = '.contactFormItem_inner';
    this.errorMsgSelector = '.contactFormItem_error';
    this.errorMsgObj = {
      required: '必須項目です。',
      katakana: 'カタカナで入力してください。',
      postalCode: '正しい郵便番号をご入力ください。',
      tel: '正しい電話番号をご入力ください。',
      email: '正しいメールアドレスをご入力ください。',
      emailCheck: '入力したメールアドレスと内容が異なります。'
    };
    if (this.form) {
      this.init();
    }
  }

  init() {
    for (const item of this.validateList) {
      this.blurTextField(item);
      this.changeCheck(item);
    }
    this.submitForm();
  }

  // ラジオボタン、チェックボックス以外のinput要素が
  // フォーカスを失ったとき
  blurTextField(item) {
    const textField = item.querySelector(this.textFieldSelector);
    if (textField) {
      const errorMsgInsertElement = item.querySelector(
        this.errorMsgInsertSelector
      );
      textField.addEventListener('blur', () => {
        // 入力文字両端の空白を削除
        textField.value = textField.value.trim();
        // すべてのバリデーションを実行
        this.validateValue(textField, errorMsgInsertElement);
      });
    }
  }

  // ラジオボタン、チェックボックスが変更されたとき
  changeCheck(item) {
    const requiredGroup = item.querySelector(this.checkGroupSelector);
    if (requiredGroup) {
      const inputList = requiredGroup.querySelectorAll('input');
      for (const input of inputList) {
        const errorMsgInsertElement = item.querySelector(
          this.errorMsgInsertSelector
        );
        input.addEventListener('change', () => {
          if (input.checked) {
            this.removeErrorMsg(errorMsgInsertElement);
          }
        });
      }
    }
  }

  // フォームを送信
  submitForm() {
    this.form.addEventListener('submit', (e) => {
      let firstErrorElement = null;
      for (const item of this.validateList) {
        const errorMsgInsertElement = item.querySelector(
          this.errorMsgInsertSelector
        );
        const textField = item.querySelector(this.textFieldSelector);
        const requiredGroup = item.querySelector(this.checkGroupSelector);
        // テキストフィールドのチェック
        if (textField) {
          this.validateValue(textField, errorMsgInsertElement);
        }
        // radioとcheckboxのチェック
        if (requiredGroup) {
          const inputList = requiredGroup.querySelectorAll('input');
          let isChecked = false;
          for (const input of inputList) {
            if (input.checked) {
              isChecked = true;
              break;
            }
          }
          if (!isChecked) {
            const requiredErrorMsg =
              requiredGroup.dataset.groupRequired === ''
                ? this.errorMsgObj.required
                : requiredGroup.dataset.groupRequired;
            this.showErrorMsg(errorMsgInsertElement, requiredErrorMsg);
          }
        }
        // 最初のエラー要素にスクロール
        if (this.hasError(item)) {
          e.preventDefault();
          if (!firstErrorElement) {
            firstErrorElement = item;
          }
        }
      }
      this.scrollFirstError(firstErrorElement);
    });
  }

  // 最初のエラー要素までスクロール
  scrollFirstError(target) {
    const header = document.getElementById('js-header');
    const headerHeight = header.getBoundingClientRect().height;
    const rect = target.getBoundingClientRect();
    const scrollTop = window.scrollY;
    const targetTop = rect.top + scrollTop - headerHeight;
    window.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    });
  }

  // 入力値にエラーがあるか判定
  hasError(target) {
    return Boolean(target.querySelectorAll(this.errorMsgSelector).length > 0);
  }

  // エラーメッセージを表示
  showErrorMsg(errorMsgInsertElement, msg) {
    if (this.hasError(errorMsgInsertElement)) {
      this.removeErrorMsg(errorMsgInsertElement);
    }
    errorMsgInsertElement.insertAdjacentHTML(
      'beforeend',
      `<p class="contactFormItem_error">${msg}</p>`
    );
  }

  // エラーメッセージを削除
  removeErrorMsg(errorMsgInsertElement) {
    if (this.hasError(errorMsgInsertElement)) {
      const errorMsgElement = errorMsgInsertElement.querySelector(
        this.errorMsgSelector
      );
      errorMsgInsertElement.removeChild(errorMsgElement);
    }
  }

  // 入力文字のバリデーション
  validateValue(textField, errorMsgInsertElement) {
    const isRequired = typeof textField.dataset.required !== 'undefined';
    if (textField.value) {
      // 必須項目だったらエラーメッセージを削除
      if (isRequired) {
        this.removeErrorMsg(errorMsgInsertElement);
      }
      const type = textField.dataset.validate;
      let errorType = null;
      switch (type) {
        case 'katakana':
          textField.value = this.formatKatakana(textField.value);
          if (this.isErrorKatakana(textField.value)) {
            errorType = type;
          }
          break;

        case 'postal-code':
          textField.value = this.formatNumber(textField.value);
          if (this.isErrorPostalCode(textField.value)) {
            errorType = type;
          }
          break;

        case 'tel':
          textField.value = this.formatNumber(textField.value);
          if (this.isErrorTel(textField.value)) {
            errorType = type;
          }
          break;

        case 'email':
          textField.value = this.formatEmail(textField.value);
          if (this.isErrorEmail(textField.value)) {
            errorType = type;
          }
          break;

        case 'email-check':
          textField.value = this.formatEmail(textField.value);
          if (this.isErrorEmailCheck(textField.value)) {
            errorType = type;
          }
          break;
      }
      if (errorType) {
        errorType = this.formatCamelCase(textField.dataset.validate);
        this.showErrorMsg(errorMsgInsertElement, this.errorMsgObj[errorType]);
      }
    }
    // 値が空のときの処理
    else {
      // 必須項目だったらエラーメッセージを表示
      if (isRequired) {
        const requiredErrorMsg =
          textField.dataset.required === ''
            ? this.errorMsgObj.required
            : textField.dataset.required;
        this.showErrorMsg(errorMsgInsertElement, requiredErrorMsg);
      }
      // エラーメッセージを削除
      else {
        this.removeErrorMsg(errorMsgInsertElement);
      }
    }
  }

  // カタカナのバリデーション
  isErrorKatakana(str) {
    const katakanaRegex = /^[\p{scx=Katakana}|ｦ-ﾟ|\s]+$/u;
    if (!katakanaRegex.test(str)) {
      return true;
    }
  }

  // 郵便番号のバリデーション
  isErrorPostalCode(str) {
    if (!str.match(/^[0-9]{7}$/)) {
      return true;
    }
  }

  // 電話番号のバリデーション
  isErrorTel(str) {
    if (!str.match(/^[0-9]{9,12}$/)) {
      return true;
    }
  }

  // メールアドレスのバリデーション
  isErrorEmail(str) {
    const emailRegex =
      /^[A-Za-z0-9]{1}[A-Za-z0-9._+-]*@[A-Za-z0-9._-]+\.[A-Za-z0-9-]+$/;
    if (!emailRegex.test(str)) {
      return true;
    }
  }

  // 確認用メールアドレスのバリデーション
  isErrorEmailCheck(str) {
    const enterEmail = document.getElementById('email').value;
    if (str !== enterEmail) {
      return true;
    }
  }

  // ひらがな、半角カタカナをカタカナに変換
  formatKatakana(str) {
    // prettier-ignore
    const kanaMap = {
      'ｶﾞ': 'ガ', 'ｷﾞ': 'ギ', 'ｸﾞ': 'グ', 'ｹﾞ': 'ゲ', 'ｺﾞ': 'ゴ',
      'ｻﾞ': 'ザ', 'ｼﾞ': 'ジ', 'ｽﾞ': 'ズ', 'ｾﾞ': 'ゼ', 'ｿﾞ': 'ゾ',
      'ﾀﾞ': 'ダ', 'ﾁﾞ': 'ヂ', 'ﾂﾞ': 'ヅ', 'ﾃﾞ': 'デ', 'ﾄﾞ': 'ド',
      'ﾊﾞ': 'バ', 'ﾋﾞ': 'ビ', 'ﾌﾞ': 'ブ', 'ﾍﾞ': 'ベ', 'ﾎﾞ': 'ボ',
      'ﾊﾟ': 'パ', 'ﾋﾟ': 'ピ', 'ﾌﾟ': 'プ', 'ﾍﾟ': 'ペ', 'ﾎﾟ': 'ポ',
      'ｳﾞ': 'ヴ', 'ﾜﾞ': 'ヷ', 'ｦﾞ': 'ヺ',
      'ｱ': 'ア', 'ｲ': 'イ', 'ｳ': 'ウ', 'ｴ': 'エ', 'ｵ': 'オ',
      'ｶ': 'カ', 'ｷ': 'キ', 'ｸ': 'ク', 'ｹ': 'ケ', 'ｺ': 'コ',
      'ｻ': 'サ', 'ｼ': 'シ', 'ｽ': 'ス', 'ｾ': 'セ', 'ｿ': 'ソ',
      'ﾀ': 'タ', 'ﾁ': 'チ', 'ﾂ': 'ツ', 'ﾃ': 'テ', 'ﾄ': 'ト',
      'ﾅ': 'ナ', 'ﾆ': 'ニ', 'ﾇ': 'ヌ', 'ﾈ': 'ネ', 'ﾉ': 'ノ',
      'ﾊ': 'ハ', 'ﾋ': 'ヒ', 'ﾌ': 'フ', 'ﾍ': 'ヘ', 'ﾎ': 'ホ',
      'ﾏ': 'マ', 'ﾐ': 'ミ', 'ﾑ': 'ム', 'ﾒ': 'メ', 'ﾓ': 'モ',
      'ﾔ': 'ヤ', 'ﾕ': 'ユ', 'ﾖ': 'ヨ',
      'ﾗ': 'ラ', 'ﾘ': 'リ', 'ﾙ': 'ル', 'ﾚ': 'レ', 'ﾛ': 'ロ',
      'ﾜ': 'ワ', 'ｦ': 'ヲ', 'ﾝ': 'ン',
      'ｧ': 'ァ', 'ｨ': 'ィ', 'ｩ': 'ゥ', 'ｪ': 'ェ', 'ｫ': 'ォ',
      'ｯ': 'ッ', 'ｬ': 'ャ', 'ｭ': 'ュ', 'ｮ': 'ョ',
      '｡': '。', '､': '、', 'ｰ': 'ー', '｢': '「', '｣': '」', '･': '・'
    }
    const reg = new RegExp('(' + Object.keys(kanaMap).join('|') + ')', 'g');

    // ひらがなをカタカナに変換
    str = str.replace(/[ぁ-ん]/g, (s) => {
      return String.fromCharCode(s.charCodeAt(0) + 0x60);
    });

    // 半角カタカナを全角カタカナに変換
    str = str
      .replace(reg, function (match) {
        return kanaMap[match];
      })
      .replace(/ﾞ/g, '゛')
      .replace(/ﾟ/g, '゜');
    return str;
  }

  // 全角数字、ハイフンを数字に変換
  formatNumber(str) {
    // 全角数字を半角に変換
    str = str.replace(/[０-９]/g, (s) => {
      return String.fromCharCode(s.charCodeAt(0) - 65248);
    });
    // ハイフンを削除
    str = str.replace(/[-－﹣−‐⁃‑‒–—﹘―⎯⏤ーｰ─━]/g, '');
    return str;
  }

  // 全角英語、全角＠．をメールアドレスに変換
  formatEmail(str) {
    // 全角英語を半角に変換
    str = str.replace(/[ａ-ｚＡ-Ｚ]/g, (s) => {
      return String.fromCharCode(s.charCodeAt(0) - 0xfee0);
    });
    // 全角＠．を半角に変換
    str = str.replace(/＠/g, '@').replace(/．/g, '.');
    // 全角数字を半角に変換
    str = str.replace(/[０-９]/g, (s) => {
      return String.fromCharCode(s.charCodeAt(0) - 65248);
    });
    return str;
  }

  // 文字列をキャメルケースに変換
  formatCamelCase(str) {
    return str.replace(/[_|-]./g, (searchStr) => {
      return searchStr.charAt(1).toUpperCase();
    });
  }
}

const formValidation = new FormValidation();
export default formValidation;

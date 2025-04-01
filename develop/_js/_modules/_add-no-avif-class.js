/*
 * Avif非対応の場合、bodyにclassを付与
 */

class AddNoAvifClass {
  constructor() {
    this.init();
  }

  init() {
    this.bodyClass = 'is-no-avif';
    this.addBodyClass();
  }

  // Avif対応の判定
  isAvifSupport() {
    return new Promise((res) => {
      const avif = new Image();
      avif.src =
        'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=';
      avif.onload = avif.onerror = function () {
        res(avif.height === 2);
      };
    });
  }

  // bodyにclassを付与
  async addBodyClass() {
    this.isAvifSupport().then((result) => {
      if (!result) {
        document.body.classList.add(this.bodyClass);
      }
    });
  }
}
const addNoAvifClass = new AddNoAvifClass();
export default addNoAvifClass;

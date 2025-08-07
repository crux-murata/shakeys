/*
 * タップ時にclassを付与
 */

import delegateEvent from '../_utilities/_delegate-event.js';

class AddTapClass {
  constructor() {
    this.event = {
      enter: window.ontouchstart === null ? 'touchstart' : 'mouseover',
      leave:
        window.ontouchend === null ? ['touchend', 'touchcancel'] : ['mouseout']
    };
    this.target = 'a, button, summary, .js-hover';
  }

  init() {
    this.addEnterEvent();
    this.addLeaveEvent();
  }

  addEnterEvent() {
    delegateEvent(document, this.event.enter, this.target, (e, el) => {
      if (el.contains(e.relatedTarget)) return;
      el.classList.add('is-hover');
    });
  }

  addLeaveEvent() {
    for (const event of this.event.leave) {
      delegateEvent(document, event, this.target, (e, el) => {
        if (el.contains(e.relatedTarget)) return;
        el.classList.remove('is-hover');
      });
    }
  }
}

const addTapClass = new AddTapClass();
addTapClass.init();
export default addTapClass;

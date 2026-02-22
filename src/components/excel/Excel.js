import {$} from '@core/dom';

export class Excel {
  constructor(selector, options) {
    this.$el = document.querySelector(selector);
    this.components = options.components || [];
  }

  getRoot() {
    const $root = $.create('div', 'excel');

    this.components = this.components.map((Component) => {
      // const $el = document.createElement('div');
      // $el.classList.add(Component.className);
      const $el = $.create('div', Component.className);
      const component = new Component($($el));
      // Debug
      if (component.name) {
        window['c' + component.name] = component;
      }
      $el.innerHTML = component.toHTML();
      $root.append($el);
      return component;
    });

    return $root;
  }
  render() {
    this.$el.append(this.getRoot());

    this.components.forEach(component => component.init());
  }
}

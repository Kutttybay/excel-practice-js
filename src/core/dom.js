class Dom {
  constructor(el) {
    this.$el = el;
  }

  on(eventType, callback) {
    this.$el.addEventListener(eventType, callback);
  }
}

export function $(selector) {
  if (typeof selector === 'string') {
    return new Dom(document.querySelector(selector));
  } else {
    return new Dom(selector);
  }
}

$.create = (tagName, classes = '') => {
  const el = document.createElement(tagName);
  if (classes) {
    el.classList.add(classes);
  }
  return el;
};

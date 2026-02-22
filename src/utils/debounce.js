export function debounce(fn, delay = 250) {
  let timerId;
  return function debounced(...args) {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

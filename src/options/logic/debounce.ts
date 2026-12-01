/**
 * Mouse Dictionary (https://github.com/wtetsu/mouse-dictionary/)
 * Copyright 2018-present wtetsu
 * Licensed under MIT
 *
 * Super simple, no dependency implementation of debounce.
 *
 * Based on:
 * https://github.com/lodash/lodash/blob/master/debounce.js
 * https://github.com/component/debounce/blob/master/index.js
 */

export const debounce = <A extends unknown[]>(
  functionBody: (...args: A) => void,
  wait: number,
): ((...args: A) => void) => {
  let _timestamp: number;
  let _id: number | undefined;
  let _args: A;

  const later = () => {
    const elapsed = Date.now() - _timestamp;

    if (elapsed < wait) {
      _id = setTimeout(later, wait - elapsed);
    } else {
      _id = undefined;
      functionBody(..._args);
    }
  };

  const debounced = (...args: A) => {
    _timestamp = Date.now();
    _args = args;
    if (_id === undefined) {
      _id = setTimeout(later, wait);
      functionBody(...args);
    }
  };

  return debounced;
};

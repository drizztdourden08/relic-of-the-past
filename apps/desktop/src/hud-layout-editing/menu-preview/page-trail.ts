/* @layer renderer-components @kind logic */
const NUMBER = /^\d+$/;

const pageTrail = (key: string): readonly number[] =>
  key.split('.').filter((step) => NUMBER.test(step)).map(Number);

export { pageTrail };

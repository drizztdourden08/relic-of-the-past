/* @layer renderer-components @kind logic */
const shortNumber = (value: number): number => Math.round(value * 1000) / 1000;

export { shortNumber };

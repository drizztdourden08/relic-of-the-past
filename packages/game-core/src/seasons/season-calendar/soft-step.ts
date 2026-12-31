/* @layer bridge-wasm @kind logic */
const softStep = (value: number): number => {
  const part = Math.min(1, Math.max(0, value));
  return part * part * (3 - 2 * part);
};

export { softStep };

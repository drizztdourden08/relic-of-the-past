/* @layer bridge-wasm @kind logic */
const shareBelow = (value: number): number => {
  const part = 1 / (1 + 0.2316419 * Math.abs(value));
  const tail = 0.3989423 * Math.exp(-value * value / 2) * part * (0.3193815 + part * (-0.3565638 + part * (1.781478 + part * (-1.821256 + part * 1.330274))));
  return value > 0 ? 1 - tail : tail;
};

export { shareBelow };

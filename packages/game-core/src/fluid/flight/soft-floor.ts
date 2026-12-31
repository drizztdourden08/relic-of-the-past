/* @layer bridge-wasm @kind logic */
const windowOf = (values: readonly number[], at: number, reach: number): number[] => values.slice(Math.max(0, at - reach), at + reach + 1);

const softFloor = (values: readonly number[], reach: number): number[] => {
  const lows = values.map((_, at) => Math.min(...windowOf(values, at, reach)));
  return lows.map((_, at) => {
    const near = windowOf(lows, at, reach);
    return near.reduce((sum, low) => sum + low, 0) / near.length;
  });
};

export { softFloor };

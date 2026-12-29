/* @layer bridge-wasm @kind logic */
const isRound = (body: readonly number[], size: number): boolean => {
  const xs = body.map((at) => at % size);
  const ys = body.map((at) => Math.floor(at / size));
  const wide = Math.max(...xs) - Math.min(...xs) + 1;
  const tall = Math.max(...ys) - Math.min(...ys) + 1;
  const isLong = Math.max(wide, tall) > Math.min(wide, tall) * 3;
  return !isLong && body.length > (wide * tall) / 2;
};

export { isRound };

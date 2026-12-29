/* @layer bridge-wasm @kind logic */
const blurLine = (from: Float32Array, to: Float32Array, line: { start: number; step: number; count: number }, reach: number): void => {
  const { start, step, count } = line;
  const at = (index: number): number => from[start + Math.min(count - 1, Math.max(0, index)) * step] ?? 0;
  let sum = 0;
  for (let index = -reach; index <= reach; index += 1) sum += at(index);
  for (let index = 0; index < count; index += 1) {
    to[start + index * step] = sum / (reach * 2 + 1);
    sum += at(index + reach + 1) - at(index - reach);
  }
};

const blurHeights = (heights: Float32Array, width: number, height: number, reach: number): Float32Array => {
  const across = new Float32Array(heights.length), out = new Float32Array(heights.length);
  for (let y = 0; y < height; y += 1) blurLine(heights, across, { start: y * width, step: 1, count: width }, reach);
  for (let x = 0; x < width; x += 1) blurLine(across, out, { start: x, step: width, count: height }, reach);
  return out;
};

export { blurHeights };

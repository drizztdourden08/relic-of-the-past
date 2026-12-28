/* @layer shared-storage @kind logic */
import type { Near, PictureSize } from './png.type';

const paeth = ({ left, up, corner }: Near): number => {
  const guess = left + up - corner;
  const toLeft = Math.abs(guess - left);
  const toUp = Math.abs(guess - up);
  const toCorner = Math.abs(guess - corner);
  if (toLeft <= toUp && toLeft <= toCorner) return left;
  return toUp <= toCorner ? up : corner;
};

const predict = (filter: number, near: Near): number | null => {
  const { left, up } = near;
  return [0, left, up, (left + up) >> 1, paeth(near)][filter] ?? null;
};

const unfilterRows = (raw: Uint8Array, { width, height }: PictureSize, channels: number): Uint8Array | null => {
  const stride = width * channels;
  if (raw.length !== (stride + 1) * height) return null;
  const out = new Uint8Array(stride * height);
  const at = (row: number, column: number): number => (row < 0 || column < 0 ? 0 : out[row * stride + column] ?? 0);
  for (let row = 0; row < height; row += 1) {
    const filter = raw[row * (stride + 1)] ?? 0;
    for (let column = 0; column < stride; column += 1) {
      const near = { left: at(row, column - channels), up: at(row - 1, column), corner: at(row - 1, column - channels) };
      const guess = predict(filter, near);
      if (guess === null) return null;
      out[row * stride + column] = ((raw[row * (stride + 1) + 1 + column] ?? 0) + guess) & 0xff;
    }
  }
  return out;
};

export { unfilterRows };

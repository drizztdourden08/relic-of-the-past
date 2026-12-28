/* @layer shared-storage @kind logic */
import type { PictureSize } from './png.type';

type Near = { left: number; up: number; corner: number };

const paeth = ({ left, up, corner }: Near): number => {
  const guess = left + up - corner;
  const [toLeft, toUp, toCorner] = [left, up, corner].map((value) => Math.abs(guess - value));
  if (toLeft <= toUp && toLeft <= toCorner) return left;
  return toUp <= toCorner ? up : corner;
};

const PREDICT: ReadonlyArray<(near: Near) => number> = [
  () => 0,
  ({ left }) => left,
  ({ up }) => up,
  ({ left, up }) => (left + up) >> 1,
  paeth,
];

const unfilterRows = (raw: Uint8Array, { width, height }: PictureSize, channels: number): Uint8Array | null => {
  const stride = width * channels;
  if (raw.length !== (stride + 1) * height) return null;
  const out = new Uint8Array(stride * height);
  const at = (row: number, column: number): number => (row < 0 || column < 0 ? 0 : out[row * stride + column] ?? 0);
  for (let row = 0; row < height; row += 1) {
    const predict = PREDICT[raw[row * (stride + 1)] ?? 0];
    if (!predict) return null;
    for (let column = 0; column < stride; column += 1) {
      const near = { left: at(row, column - channels), up: at(row - 1, column), corner: at(row - 1, column - channels) };
      out[row * stride + column] = ((raw[row * (stride + 1) + 1 + column] ?? 0) + predict(near)) & 0xff;
    }
  }
  return out;
};

export { unfilterRows };

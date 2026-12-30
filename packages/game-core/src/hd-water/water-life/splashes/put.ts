/* @layer bridge-wasm @kind logic */
import { FRONT, STRIPPED, TONES } from '../water-life.constants';
import type { StampLayer } from '../water-life.type';

interface Dot {
  x: number;
  y: number;
  tone: keyof typeof TONES;
  isFront: boolean;
}

const put = ({ data, width, height }: StampLayer, { x, y, tone, isFront }: Dot): void => {
  const col = Math.round(x), row = Math.round(y);
  if (col < 0 || row < 0 || col >= width || row >= height) return;
  const at = row * width + col;
  data[at] = ((data[at] ?? 0) & STRIPPED) | TONES[tone] | (isFront ? FRONT : 0);
};

export { put };

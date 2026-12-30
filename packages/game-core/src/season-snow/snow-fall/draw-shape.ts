/* @layer bridge-wasm @kind logic */
import { SHAPES } from './snow-fall.constants';
import type { FallFrame, Flake } from './snow-fall.type';

const drawShape = ({ pen, zoom }: FallFrame, x: number, y: number, shape: Flake['shape'], style: string): void => {
  pen.fillStyle = style;
  for (const [across, down, width, height] of SHAPES[shape] ?? []) pen.fillRect(x + across * zoom, y + down * zoom, width * zoom, height * zoom);
};

export { drawShape };

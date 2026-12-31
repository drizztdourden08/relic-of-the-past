/* @layer bridge-wasm @kind logic */
import { SHAPES } from './snow-fall.constants';
import type { Dot, FallFrame } from './snow-fall.type';

const drawShape = ({ pen, zoom }: FallFrame, { x, y, shape, style }: Dot): void => {
  pen.fillStyle = style;
  for (const [across, down, width, height] of SHAPES[shape] ?? []) pen.fillRect(x + across * zoom, y + down * zoom, width * zoom, height * zoom);
};

export { drawShape };

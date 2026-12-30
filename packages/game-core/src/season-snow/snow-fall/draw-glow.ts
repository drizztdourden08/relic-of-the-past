/* @layer bridge-wasm @kind logic */
import type { FallFrame } from './snow-fall.type';

const drawGlow = ({ pen, zoom }: FallFrame, x: number, y: number, rings: readonly (readonly [reach: number, share: number])[], strength: number): void => {
  pen.globalCompositeOperation = 'lighter';
  for (const [reach, share] of rings) {
    pen.fillStyle = `rgba(255,96,24,${(share * strength).toFixed(3)})`;
    pen.fillRect(x - (reach - 1) * zoom, y - (reach - 1) * zoom, (2 * reach - 1) * zoom, (2 * reach - 1) * zoom);
  }
  pen.globalCompositeOperation = 'source-over';
};

export { drawGlow };

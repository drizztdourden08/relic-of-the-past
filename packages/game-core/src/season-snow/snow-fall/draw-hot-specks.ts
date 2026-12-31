/* @layer bridge-wasm @kind logic */
import { drawGlow } from './draw-glow';
import { SPECK_GLOW } from './snow-fall.constants';
import type { FallFrame } from './snow-fall.type';

const drawHotSpecks = (frame: FallFrame): void => {
  const { pen, zoom, night, left, top, scene: { specks } } = frame;
  for (const { x: place, y, z, age } of specks.filter(({ isHot }) => isHot)) {
    const heat = Math.max(0.35, 1 - age / 110), across = Math.round(place - left) * zoom, down = Math.round(y - z - top) * zoom;
    drawGlow(frame, { x: across, y: down, rings: SPECK_GLOW, strength: heat * (0.5 + 0.5 * night) });
    pen.fillStyle = `rgba(255,${Math.round(110 + 110 * heat)},${Math.round(40 + 70 * heat)},1)`;
    pen.fillRect(across, down, zoom, zoom);
  }
};

export { drawHotSpecks };

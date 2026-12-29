/* @layer renderer-hud @kind logic */
import { GLOW, GLOW_EDGE, GLOW_MS, GLOW_REACH } from '../HudWorldMap.constants';
import type { PlacedMark } from '../HudWorldMap.type';
import type { MarkBrush } from './world-painter.type';

const drawNextGlow = (
  ctx: CanvasRenderingContext2D, placed: readonly PlacedMark[], { size, now, isStill }: Pick<MarkBrush, 'size' | 'now'> & { isStill: boolean },
): void => {
  const beat = isStill ? 1 : 0.8 + 0.2 * Math.sin(now / GLOW_MS);
  placed.filter(({ mark }) => mark.isNext).forEach(({ left, top }) => {
    const reach = size * GLOW_REACH;
    const light = ctx.createRadialGradient(left, top, 0, left, top, reach);
    light.addColorStop(0, GLOW);
    light.addColorStop(1, GLOW_EDGE);
    ctx.globalAlpha = beat;
    ctx.fillStyle = light;
    ctx.fillRect(left - reach, top - reach, reach * 2, reach * 2);
    ctx.globalAlpha = 1;
  });
};

export { drawNextGlow };

/* @layer renderer-hud @kind logic */
import { GLOW, GLOW_CORE, GLOW_EDGE, GLOW_MS, GLOW_REACH } from '../HudWorldMap.constants';
import type { PlacedMark } from '../HudWorldMap.type';
import type { GlowBrush } from './world-painter.type';

const drawNextGlow = (ctx: CanvasRenderingContext2D, placed: readonly PlacedMark[], { size, now, isStill }: GlowBrush): void => {
  const beat = isStill ? 1 : 0.8 + 0.2 * Math.sin(now / GLOW_MS);
  const reach = size * GLOW_REACH;
  const chosen = placed.filter(({ mark }) => mark.isChosen);
  const lit = chosen.length > 0 ? chosen : placed.filter(({ mark }) => mark.isNext);
  lit.forEach(({ left, top }) => {
    const light = ctx.createRadialGradient(left, top, reach * GLOW_CORE, left, top, reach);
    light.addColorStop(0, GLOW);
    light.addColorStop(1, GLOW_EDGE);
    ctx.globalAlpha = beat;
    ctx.fillStyle = light;
    ctx.fillRect(left - reach, top - reach, reach * 2, reach * 2);
    ctx.globalAlpha = 1;
  });
};

export { drawNextGlow };

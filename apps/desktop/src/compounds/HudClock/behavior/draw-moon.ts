/* @layer renderer-hud @kind logic */
import type { ClockBody } from '../HudClock.type';

const drawMoon = (ctx: CanvasRenderingContext2D, { x, y, r, paint }: ClockBody): void => {
  ctx.beginPath();
  ctx.arc(x, y, r * 0.86, -Math.PI * 0.32, Math.PI * 0.82, false);
  ctx.arc(x + r * 0.03 - r * 0.3, y - r * 0.27, r * 0.72, Math.PI * 0.72, -Math.PI * 0.24, true);
  ctx.closePath();
  ctx.fillStyle = paint;
  ctx.fill();
};

export { drawMoon };

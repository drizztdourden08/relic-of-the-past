/* @layer renderer-hud @kind logic */
import { FULL_TURN, SUN_RAYS } from '../HudClock.constants';
import type { ClockBody } from '../HudClock.type';

const drawSun = (ctx: CanvasRenderingContext2D, { x, y, r, paint }: ClockBody): void => {
  ctx.beginPath();
  ctx.arc(x, y, r * 0.56, 0, FULL_TURN);
  ctx.fillStyle = paint;
  ctx.fill();
  ctx.beginPath();
  Array.from({ length: SUN_RAYS }, (_, ray) => (ray / SUN_RAYS) * FULL_TURN).forEach((turn) => {
    ctx.moveTo(x + Math.cos(turn) * r * 0.76, y + Math.sin(turn) * r * 0.76);
    ctx.lineTo(x + Math.cos(turn) * r, y + Math.sin(turn) * r);
  });
  ctx.lineWidth = r * 0.2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = paint;
  ctx.stroke();
};

export { drawSun };

/* @layer renderer-hud @kind logic */
import { FULL_TURN } from '../HudClock.constants';
import type { ClockDrawing } from '../HudClock.type';
import { drawMoon } from './draw-moon';
import { drawSun } from './draw-sun';

const drawDisc = ({ ctx, paints, moment: { turn }, size: { w, h } }: ClockDrawing): void => {
  const r = Math.min(w, h) / 2;
  ctx.translate(w / 2, h / 2);
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, FULL_TURN);
  ctx.clip();
  ctx.rotate(turn + Math.PI / 2);
  const ground = ctx.createLinearGradient(0, -r, 0, r);
  [[0, paints.day], [0.4, paints.day], [0.5, paints.dusk], [0.6, paints.night], [1, paints.night]].forEach(([at, paint]) => {
    ground.addColorStop(Number(at), String(paint));
  });
  ctx.fillStyle = ground;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  drawSun(ctx, { x: 0, y: -r * 0.36, r: r * 0.36, paint: paints.sun });
  drawMoon(ctx, { x: 0, y: r * 0.38, r: r * 0.34, paint: paints.moon });
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(-r * 0.17, -r);
  ctx.lineTo(r * 0.17, -r);
  ctx.lineTo(0, -r * 0.8);
  ctx.closePath();
  ctx.fillStyle = paints.line;
  ctx.fill();
};

export { drawDisc };

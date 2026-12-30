/* @layer renderer-hud @kind logic */
import { FULL_TURN } from '../HudClock.constants';
import type { ClockDrawing } from '../HudClock.type';
import { drawMoon } from './draw-moon';
import { drawSun } from './draw-sun';

const drawDial = ({ ctx, paints, moment: { night, turn }, size: { w, h } }: ClockDrawing): void => {
  const r = Math.min(w, h) / 2;
  const [ring, wide] = [r * 0.82, r * 0.13];
  ctx.translate(w / 2, h / 2);
  ctx.lineWidth = wide;
  [{ from: Math.PI, paint: paints.day }, { from: 0, paint: paints.night }].forEach(({ from, paint }) => {
    ctx.beginPath();
    ctx.arc(0, 0, ring, from + 0.12, from + Math.PI - 0.12);
    ctx.strokeStyle = paint;
    ctx.stroke();
  });
  ctx.globalAlpha = 1 - night;
  drawSun(ctx, { x: 0, y: 0, r: r * 0.46, paint: paints.sun });
  ctx.globalAlpha = night;
  drawMoon(ctx, { x: 0, y: 0, r: r * 0.46, paint: paints.moon });
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(ring * Math.cos(turn), ring * Math.sin(turn), wide * 1.35, 0, FULL_TURN);
  ctx.fillStyle = paints.line;
  ctx.fill();
};

export { drawDial };

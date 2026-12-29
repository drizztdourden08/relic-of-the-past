/* @layer renderer-components @kind logic */
import { SUN_RADIUS_PX } from '../LightStudio.constants';
import type { MarkSheet } from './draw-marks.type';
import { sunDial } from './sun-dial';

const drawSunDial = ({ ctx, ink, model }: MarkSheet, stage: { width: number }): void => {
  if (!model.mood) return;
  const middle = sunDial.middle(stage), sun = sunDial.place(stage, model.mood.sun);
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = ink.shade;
  ctx.beginPath();
  ctx.arc(middle.x, middle.y, SUN_RADIUS_PX + 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = ink.quiet;
  ctx.lineWidth = 1;
  for (const share of [1, 0.5]) {
    ctx.beginPath();
    ctx.arc(middle.x, middle.y, SUN_RADIUS_PX * share, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = ink.accent;
  ctx.beginPath();
  ctx.moveTo(sun.x, sun.y);
  ctx.lineTo(middle.x, middle.y);
  ctx.stroke();
  ctx.fillStyle = model.mood.sun.color;
  ctx.beginPath();
  ctx.arc(sun.x, sun.y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
};

export { drawSunDial };

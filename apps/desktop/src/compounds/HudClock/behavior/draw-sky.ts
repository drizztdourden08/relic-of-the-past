/* @layer renderer-hud @kind logic */
import { DUSK_BANDS, HILL_CELLS, MOON_CELLS, STAR_CELLS, SUN_CELLS } from '../HudClock.constants';
import type { ClockDrawing } from '../HudClock.type';
import { drawCells } from './draw-cells';

const drawSky = ({ ctx, paints, moment: { night, dusk, turn }, size }: ClockDrawing, cell: number): void => {
  const [w, h] = [Math.max(1, Math.round(size.w / cell)), Math.max(1, Math.round(size.h / cell))];
  ctx.scale(size.w / w, size.h / h);
  const cover = (paint: string, share: number, from = 0): void => {
    ctx.globalAlpha = share;
    ctx.fillStyle = paint;
    ctx.fillRect(0, from, w, h - from);
  };
  cover(paints.day, 1);
  cover(paints.night, night);
  DUSK_BANDS.forEach(({ from, paint, share }) => cover(paints[paint], share * Math.sqrt(dusk), Math.round(h * from)));
  ctx.globalAlpha = night * (1 - dusk * 0.7);
  ctx.fillStyle = paints.moon;
  STAR_CELLS.forEach(([x, y]) => ctx.fillRect(Math.round(x * w), Math.round(y * h), 1, 1));
  ctx.globalAlpha = 1;
  const [across, up] = [w * 0.42, h - 6];
  [{ cells: SUN_CELLS, paint: paints.sun, at: turn }, { cells: MOON_CELLS, paint: paints.moon, at: turn + Math.PI }].forEach(({ cells, paint, at }) => {
    const half = cells.length / 2;
    drawCells(ctx, cells, { x: Math.round(w / 2 + across * Math.cos(at) - half), y: Math.round(h + up * Math.sin(at) - half + 1), paint });
  });
  ctx.fillStyle = paints.line;
  Array.from({ length: w }, (_, x) => ctx.fillRect(x, h - (HILL_CELLS[Math.floor(x / 2) % HILL_CELLS.length] ?? 0), 1, h));
};

export { drawSky };

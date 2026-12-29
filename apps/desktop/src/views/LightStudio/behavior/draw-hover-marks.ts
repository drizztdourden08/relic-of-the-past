/* @layer renderer-components @kind logic */
import { TILE } from '@app/light-editing';
import type { MarkSheet } from './draw-marks.type';
import { hoverRect } from './hover-rect';

const drawGrid = ({ ctx, ink, model, spot }: MarkSheet): void => {
  const { width, height } = model.shot.pixels;
  ctx.strokeStyle = ink.text;
  ctx.lineWidth = 1;
  for (let at = 0; at <= width; at += TILE) {
    ctx.globalAlpha = at % (TILE * 2) === 0 ? 0.28 : 0.12;
    const from = spot({ x: at, y: 0 }), to = spot({ x: at, y: height });
    ctx.strokeRect(from.x, from.y, 0, to.y - from.y);
  }
  for (let at = 0; at <= height; at += TILE) {
    ctx.globalAlpha = at % (TILE * 2) === 0 ? 0.28 : 0.12;
    const from = spot({ x: 0, y: at }), to = spot({ x: width, y: at });
    ctx.strokeRect(from.x, from.y, to.x - from.x, 0);
  }
  ctx.globalAlpha = 1;
};

const drawHoverMarks = (sheet: MarkSheet): void => {
  const { ctx, ink, model, stage, draft, box } = sheet;
  if (stage.isGridShown || stage.tool === 'object') drawGrid(sheet);
  ctx.lineWidth = 2;
  if (stage.isOpenShown) {
    ctx.strokeStyle = ink.warning;
    ctx.setLineDash([4, 4]);
    for (const place of model.open) ctx.strokeRect(...box(place));
    ctx.setLineDash([]);
  }
  const rect = draft ?? hoverRect(sheet);
  if (!rect) return;
  ctx.strokeStyle = ink.text;
  ctx.globalAlpha = !draft && stage.tool === 'select' && !stage.placing ? 0.5 : 1;
  ctx.strokeRect(...box(rect));
  ctx.globalAlpha = 1;
};

export { drawHoverMarks };

/* @layer renderer-components @kind logic */
import { TILE } from '@app/light-editing';
import type { MarkSheet } from './draw-marks.type';
import { objectAt } from './object-at';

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
  const { ctx, ink, model, stage, hover, draft, box } = sheet;
  if (stage.isGridShown || stage.tool === 'object') drawGrid(sheet);
  ctx.lineWidth = 2;
  if (stage.isOpenShown) {
    ctx.strokeStyle = ink.warning;
    ctx.setLineDash([4, 4]);
    for (const place of model.open) ctx.strokeRect(...box(place));
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = ink.text;
  if (draft) ctx.strokeRect(...box(draft));
  if (!hover || draft) return;
  const tile = { x: Math.floor(hover.x / TILE) * TILE, y: Math.floor(hover.y / TILE) * TILE };
  const placing = model.project.objects.find(({ id }) => id === stage.placing);
  if (placing) ctx.strokeRect(...box({ ...tile, width: placing.cols * TILE, height: placing.rows * TILE }));
  else if (stage.tool === 'ground') {
    const size = stage.brush.mode === 'fill' ? 1 : stage.brush.size, back = Math.floor((size - 1) / 2) * TILE;
    ctx.strokeRect(...box({ x: tile.x - back, y: tile.y - back, width: size * TILE, height: size * TILE }));
  } else if (stage.tool === 'select') {
    const hit = objectAt(model.objects, hover);
    ctx.globalAlpha = 0.5;
    if (hit) ctx.strokeRect(...box({ x: hit.found.x, y: hit.found.y, width: hit.found.object.cols * TILE, height: hit.found.object.rows * TILE }));
    ctx.globalAlpha = 1;
  } else ctx.strokeRect(...box({ ...tile, width: TILE, height: TILE }));
};

export { drawHoverMarks };

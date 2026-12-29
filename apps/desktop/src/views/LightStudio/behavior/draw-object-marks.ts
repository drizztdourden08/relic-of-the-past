/* @layer renderer-components @kind logic */
import { outlineHas } from '@rotp/game-core';
import { TILE } from '@app/light-editing';
import { HANDLE_PX } from '../LightStudio.constants';
import type { MarkSheet, PartSheet } from './draw-marks.type';
import { partHandles } from './part-handles';
import { partRect } from './part-rect';
import { pickedPart } from './picked-part';

const drawPart = ({ ctx, ink, box, spot, part, rect, stage }: PartSheet): void => {
  ctx.strokeStyle = ink.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(...box(rect));
  if (part.shape !== 'flat' && part.shape !== 'upright') {
    const y = rect.y + rect.height - part.front;
    const from = spot({ x: rect.x, y }), to = spot({ x: rect.x + rect.width, y });
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (stage.tool !== 'select') return;
  for (const handle of partHandles(rect, part)) {
    const at = spot(handle);
    ctx.fillStyle = handle.id === 'front' ? ink.warning : ink.accent;
    ctx.fillRect(at.x - HANDLE_PX / 2, at.y - HANDLE_PX / 2, HANDLE_PX, HANDLE_PX);
    ctx.strokeStyle = ink.shade;
    ctx.lineWidth = 1;
    ctx.strokeRect(at.x - HANDLE_PX / 2, at.y - HANDLE_PX / 2, HANDLE_PX, HANDLE_PX);
  }
};

const drawTiles = (sheet: MarkSheet, picked: NonNullable<ReturnType<typeof pickedPart>>): void => {
  const { ctx, ink, box } = sheet;
  const { object, place } = picked;
  if (!place) return;
  for (const [cell, tile] of object.tiles.entries()) {
    const x = place.x + (cell % object.cols) * TILE, y = place.y + Math.floor(cell / object.cols) * TILE;
    ctx.fillStyle = tile === null ? ink.shade : ink.accent;
    ctx.globalAlpha = tile === null ? 0.5 : 0.3;
    ctx.fillRect(...box({ x: x + 0.5, y: y + 0.5, width: TILE - 1, height: TILE - 1 }));
  }
  ctx.globalAlpha = 1;
};

const drawOutline = (sheet: MarkSheet, picked: NonNullable<ReturnType<typeof pickedPart>>): void => {
  const { ctx, ink, box } = sheet;
  const { object, place } = picked;
  if (!place || !object.outline) return;
  ctx.fillStyle = ink.accent;
  ctx.globalAlpha = 0.4;
  for (let y = 0; y < object.rows * TILE; y += 1) {
    for (let x = 0; x < object.cols * TILE; x += 1) if (outlineHas(object.outline, x, y)) ctx.fillRect(...box({ x: place.x + x, y: place.y + y, width: 1, height: 1 }));
  }
  ctx.globalAlpha = 1;
};

const drawObjectMarks = (sheet: MarkSheet): void => {
  const { ctx, ink, model, stage, box } = sheet;
  const { selection } = stage;
  const picked = pickedPart(model, selection, stage.part);
  if (!picked) return;
  ctx.strokeStyle = ink.accent;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.6;
  for (const found of model.objects) {
    const isPicked = selection?.kind === 'placed' ? selection.ids.includes(found.key) : found.object.id === picked.object.id;
    if (isPicked) ctx.strokeRect(...box({ x: found.x, y: found.y, width: found.object.cols * TILE, height: found.object.rows * TILE }));
  }
  ctx.globalAlpha = 1;
  if (stage.tool === 'tiles') drawTiles(sheet, picked);
  if (stage.tool === 'outline') drawOutline(sheet, picked);
  if (picked.place) drawPart({ ...sheet, part: picked.part, rect: partRect(picked.place, picked.part) });
};

export { drawObjectMarks };

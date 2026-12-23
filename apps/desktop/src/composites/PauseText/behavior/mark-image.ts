/* @layer renderer-hud @kind logic */
import { GLYPH_GRID, MARK_INK, MARK_ROWS, MARK_TOP, PAUSE_MARKS } from '../PauseText.constants';
import type { PauseMarkId } from '../PauseText.type';

const imageByMark = new Map<PauseMarkId, string>();

const drawMark = (id: PauseMarkId): string => {
  const pixels = PAUSE_MARKS[id].pixels
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1"/>`)
    .join('');
  const box = `0 ${MARK_TOP} ${GLYPH_GRID} ${MARK_ROWS}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" fill="${MARK_INK}" shape-rendering="crispEdges">${pixels}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const markImage = (id: PauseMarkId): string => {
  const cached = imageByMark.get(id);
  if (cached) return cached;
  const image = drawMark(id);
  imageByMark.set(id, image);
  return image;
};

export { markImage };

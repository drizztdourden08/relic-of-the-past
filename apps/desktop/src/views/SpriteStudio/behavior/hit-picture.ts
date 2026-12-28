/* @layer renderer-components @kind logic */
import { placementIndex } from './placement-index';
import type { PictureHit, PictureLayout, PicturePoint, StudioArt } from './studio-art.type';

const hitPicture = (layout: PictureLayout, art: StudioArt, point: PicturePoint): PictureHit | null => {
  let covered: PictureHit | null = null;
  for (let at = layout.placements.length - 1; at >= 0; at -= 1) {
    const placement = layout.placements[at];
    const index = placementIndex(placement, point);
    if (index < 0) continue;
    const hit = { cell: placement.cell, index };
    if ((art.cells[placement.cell]?.[index] ?? 0) !== 0) return hit;
    covered ??= hit;
  }
  return covered;
};

export { hitPicture };

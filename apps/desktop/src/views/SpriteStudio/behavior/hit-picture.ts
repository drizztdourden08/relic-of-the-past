/* @layer renderer-components @kind logic */
import { pictureHits } from '@rotp/packs';
import type { PictureHit, PictureLayout, PicturePoint, StudioArt } from './studio-art.type';

const hitPicture = (layout: PictureLayout, art: StudioArt, point: PicturePoint): PictureHit | null => {
  const hits = pictureHits(layout, point);
  return hits.find(({ cell, index }) => (art.cells[cell]?.[index] ?? 0) !== 0) ?? hits[0] ?? null;
};

export { hitPicture };

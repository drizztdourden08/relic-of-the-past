/* @layer shared-storage @kind logic */
import type { PictureHit, PictureLayout, PicturePoint } from './picture.type';
import { placementIndex } from './placement-index';

const pictureHits = ({ placements }: PictureLayout, point: PicturePoint): PictureHit[] =>
  [...placements].reverse().flatMap((placement) => {
    const index = placementIndex(placement, point);
    return index < 0 ? [] : [{ cell: placement.cell, index }];
  });

export { pictureHits };

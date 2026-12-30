/* @layer renderer-lib @kind logic */
import type { HeroPosePicture } from '@rotp/game-core';
import type { HeroPicture } from './hero-picture.type';

const pictureEdges = ({ pieces, side }: Pick<HeroPosePicture, 'pieces' | 'side'>): Pick<HeroPicture, 'left' | 'right' | 'top'> => (
  [...pieces].reduce((edges, piece, at) => (piece === 0 ? edges : {
    left: Math.min(edges.left, at % side),
    right: Math.max(edges.right, (at % side) + 1),
    top: Math.min(edges.top, Math.floor(at / side)),
  }), { left: side, right: 0, top: side })
);

export { pictureEdges };

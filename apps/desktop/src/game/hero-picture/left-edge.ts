/* @layer renderer-lib @kind logic */
import type { HeroPosePicture } from '@rotp/game-core';

const leftEdge = ({ pieces, side }: Pick<HeroPosePicture, 'pieces' | 'side'>): number => (
  [...pieces].reduce((left, piece, at) => (piece > 0 ? Math.min(left, at % side) : left), side)
);

export { leftEdge };

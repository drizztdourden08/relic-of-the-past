/* @layer renderer-app @kind logic */
import type { WalkNode } from '@rotp/game-core';
import { SCREEN_TILES } from '../hand-play.constants';
import type { LiveScreen, WalkAim } from '../hand-play.type';

const walkAim = ({ quarters }: LiveScreen, { row, col, at, floor }: WalkNode, covers: boolean): WalkAim => {
  const quarter = quarters.find(({ screen: { base } }) =>
    row >= base.row && row < base.row + SCREEN_TILES && col >= base.col && col < base.col + SCREEN_TILES);
  const { base } = quarter?.screen ?? { base: { row: 0, col: 0 } };
  return {
    screenId: quarter?.screenId ?? null,
    tile: { row: row - base.row, col: col - base.col },
    position: at,
    floor: floor === 0 ? 'upper' : 'lower',
    covers,
  };
};

export { walkAim };

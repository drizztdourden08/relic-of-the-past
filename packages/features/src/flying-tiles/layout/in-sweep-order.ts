/* @layer shared-features @kind logic */
import type { FlyingTilesSweep } from '../flying-tiles.type';
import type { Drawing, SmallTile } from './layout.type';
import { SWEEP_RANKS } from './sweep-ranks.constants';

const inSweepOrder = (tiles: readonly SmallTile[], drawing: Drawing, sweep: FlyingTilesSweep): SmallTile[] => {
  const rank = SWEEP_RANKS[sweep];
  const keys = (tile: SmallTile): number[] => [Math.round(rank(tile, drawing) * 8), tile.y, SWEEP_RANKS.middle(tile, drawing), tile.x];
  const compare = (a: readonly number[], b: readonly number[]): number =>
    a.reduce((found, key, index) => (found === 0 ? key - (b[index] ?? 0) : found), 0);
  return tiles.map((tile) => ({ tile, key: keys(tile) })).sort((a, b) => compare(a.key, b.key)).map(({ tile }) => tile);
};

export { inSweepOrder };

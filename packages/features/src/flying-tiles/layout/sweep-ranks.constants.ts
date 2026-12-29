/* @layer shared-features @kind constants */
import type { FlyingTilesSweep } from '../flying-tiles.type';
import type { Drawing, SmallTile, SweepRank } from './layout.type';

const TURN = 2 * Math.PI;

const fromMiddle = ({ x, y }: SmallTile, { width, height }: Drawing): SmallTile => ({ x: x - (width - 1) / 2, y: y - (height - 1) / 2 });

const distance: SweepRank = (tile, drawing) => {
  const { x, y } = fromMiddle(tile, drawing);
  return Math.hypot(x, y);
};

const clockwise: SweepRank = (tile, drawing) => {
  const { x, y } = fromMiddle(tile, drawing);
  return (Math.atan2(x, -y) + TURN) % TURN;
};

const SWEEP_RANKS: Record<FlyingTilesSweep, SweepRank> = {
  down: ({ y }) => y,
  up: ({ y }) => -y,
  right: ({ x }) => x,
  left: ({ x }) => -x,
  out: distance,
  in: (tile, drawing) => -distance(tile, drawing),
  around: clockwise,
  middle: (tile, drawing) => Math.abs(fromMiddle(tile, drawing).x),
  sides: (tile, drawing) => -Math.abs(fromMiddle(tile, drawing).x),
  diagonal: ({ x, y }) => x + y,
};

export { SWEEP_RANKS };

/* @layer bridge-wasm @kind logic */
import { SMALL, TALL, TILE_PX, WALL } from '../real-fire.constants';
import type { FlameTile } from '../real-fire.type';
import { BESIDE_TILE, BOWL_TILE, BOX_TILE, WALL_TILE } from './tile-fires.constants';
import type { FoundFire } from './tile-fires.type';

const beatAt = (x: number, y: number): string => `${x.toFixed(0)},${y.toFixed(0)}`;

const bowl = ({ x, y, isMirrored }: FlameTile): FoundFire[] => (isMirrored ? [] : [{
  beat: beatAt(x + 8, y + 4), x: x + 8, y: y + 7, way: 'up', shape: SMALL, box: [x - 12, y - 30, x + 28, y + 22], bed: [x + 2, y + 1, x + 14, y + 10], slot: null, foot: y + 14,
}]);

const box = ({ x, y, isMirrored }: FlameTile): FoundFire[] => (isMirrored ? [] : [{
  beat: beatAt(x + 8, y + 4), x: x + 8, y: y + 7.6, way: 'up', shape: TALL, box: [x - 14, y - 34, x + 30, y + 24], bed: [x + 2, y + 2, x + 14, y + 10], slot: [x + 3, y + 14, x + 13, y + 17], foot: y + 22,
}]);

const onWall = ({ x, y, isMirrored, isFlipped }: FlameTile): FoundFire[] => [{
  beat: beatAt(isMirrored ? x : x + 8, y + 4), x: x + (isMirrored ? 4.5 : 3.5), y: isFlipped ? y - 2.4 : y + 10.4, way: isFlipped ? 'down' : 'up', shape: WALL, box: [x - 10, y - 12, x + 18, y + 20], bed: null, slot: null, foot: y,
}];

const beside = ({ x, y, isMirrored, isFlipped }: FlameTile): FoundFire[] => [{
  beat: beatAt(x + 4, isFlipped ? y : y + 8), x: isMirrored ? x - 3 : x + 11, y: y + (isFlipped ? 4.5 : 3.5), way: isMirrored ? 'right' : 'left', shape: WALL, box: [x - 12, y - 10, x + 20, y + 18], bed: null, slot: null, foot: y,
}];

const tileFires = (tile: FlameTile): FoundFire[] => {
  if (tile.number === BOWL_TILE) return bowl(tile);
  if (tile.number === BOX_TILE) return box(tile);
  if (tile.number === WALL_TILE) return onWall(tile);
  return tile.number === BESIDE_TILE ? beside(tile) : [];
};

export { tileFires };

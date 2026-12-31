/* @layer bridge-wasm @kind logic */
import { SMALL, TALL, TILE_PX, WALL } from '../real-fire.constants';
import type { FireSpot, FlameTile } from '../real-fire.type';

type FoundFire = Omit<FireSpot, 'id' | 'hot' | 'warm'>;

const beatAt = (x: number, y: number): string => `${x.toFixed(0)},${y.toFixed(0)}`;

const bowl = ({ x, y, isMirrored }: FlameTile): FoundFire[] => (isMirrored ? [] : [{
  beat: beatAt(x + 8, y + 4), x: x + 8, y: y + 10, way: 'up', shape: SMALL, boxes: [[x + 2, y - 26, x + 14, y + 10]], bed: [x + 2, y + 1, x + 14, y + 10], foot: y + 14,
}]);

const box = ({ x, y, isMirrored }: FlameTile): FoundFire[] => (isMirrored ? [] : [{
  beat: beatAt(x + 8, y + 4), x: x + 8, y: y + 17, way: 'up', shape: TALL, boxes: [[x + 2, y + 2, x + 14, y + 10], [x + 3, y + 14, x + 13, y + 17]], bed: [x + 2, y + 2, x + 14, y + 17], foot: y + 22,
}]);

const onWall = ({ x, y, isMirrored, isFlipped }: FlameTile): FoundFire[] => [{
  beat: beatAt(isMirrored ? x : x + 8, y + 4), x: x + (isMirrored ? 4.5 : 3.5), y: isFlipped ? y - 3 : y + 11, way: isFlipped ? 'down' : 'up', shape: WALL,
  boxes: [isFlipped ? [x, y - 3, x + TILE_PX, y + TILE_PX] : [x, y, x + TILE_PX, y + 11]], bed: null, foot: y,
}];

const beside = ({ x, y, isMirrored, isFlipped }: FlameTile): FoundFire[] => [{
  beat: beatAt(x + 4, isFlipped ? y : y + 8), x: isMirrored ? x - 3 : x + 11, y: y + (isFlipped ? 4.5 : 3.5), way: isMirrored ? 'right' : 'left', shape: WALL,
  boxes: [isMirrored ? [x - 3, y, x + TILE_PX, y + TILE_PX] : [x, y, x + 11, y + TILE_PX]], bed: null, foot: y,
}];

const TILE_FIRES: ReadonlyMap<number, (tile: FlameTile) => FoundFire[]> = new Map([[0x1c0, bowl], [0x1c2, box], [0x1c6, onWall], [0x1c7, beside]]);

const tileFires = (tile: FlameTile): FoundFire[] => TILE_FIRES.get(tile.number)?.(tile) ?? [];

export { tileFires };

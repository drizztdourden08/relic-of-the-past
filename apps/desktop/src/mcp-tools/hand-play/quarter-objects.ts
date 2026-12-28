/* @layer renderer-app @kind logic */
import type { LiveTiles, WalkFloor } from '@rotp/game-core';
import { kindReader } from './kind-reader';
import { CELL } from './object-kinds.constants';
import { scanObjects } from './scan-objects';
import type { FloorObject } from './screen-objects.type';

const FLOORS: readonly WalkFloor[] = [0, 1];

const quarterObjects = (tiles: LiveTiles): FloorObject[] => {
  const readerOf = kindReader(tiles);
  const step = tiles.blocks ? CELL : 1;
  return FLOORS.flatMap((floor) => {
    const attrs = tiles.floors[floor];
    return attrs ? scanObjects(readerOf(attrs), step).map((object) => ({ ...object, floor })) : [];
  });
};

export { quarterObjects };

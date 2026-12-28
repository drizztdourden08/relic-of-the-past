/* @layer renderer-app @kind logic */
import type { LiveTiles } from '@rotp/game-core';
import { kindReader } from './kind-reader';
import { CELL, OBJECT_FLOORS } from './object-kinds.constants';
import { scanObjects } from './scan-objects';
import type { FloorObject } from './screen-objects.type';

const quarterObjects = (tiles: LiveTiles): FloorObject[] => {
  const readerOf = kindReader(tiles);
  const step = tiles.blocks ? CELL : 1;
  return OBJECT_FLOORS.flatMap((floor) => {
    const attrs = tiles.floors[floor];
    return attrs ? scanObjects(readerOf(attrs), step).map((object) => ({ ...object, floor })) : [];
  });
};

export { quarterObjects };

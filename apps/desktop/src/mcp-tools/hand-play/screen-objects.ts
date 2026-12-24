/* @layer renderer-app @kind logic */
import type { LiveTiles } from '@rotp/game-core';
import type { HandScreen } from '@rotp/navigation';
import { floorSpot } from './floor-spot';
import { SCREEN_TILES } from './hand-play.constants';
import { kindReader } from './kind-reader';
import { CELL } from './object-kinds.constants';
import { objectSides } from './object-sides';
import { scanObjects } from './scan-objects';
import type { ScreenObject } from './screen-objects.type';

const screenObjects = (screen: HandScreen, tiles: LiveTiles): ScreenObject[] => {
  const readerOf = kindReader(tiles);
  const step = screen.indoors ? 1 : CELL;
  return tiles.floors.flatMap((attrs, floor) => scanObjects(readerOf(attrs), step).map((object) => ({
    ...object.found,
    ...floorSpot(screen.origin, { row: object.tile.row + floor * SCREEN_TILES, col: object.tile.col }),
    sides: floor === 0 ? objectSides(screen, object) : null,
  })));
};

export { screenObjects };

/* @layer renderer-app @kind logic */
import type { LiveTiles } from '@rotp/game-core';
import type { HandScreen, WalkGround } from '@rotp/navigation';
import { floorSpot } from './floor-spot';
import { SCREEN_TILES } from './hand-play.constants';
import { objectSides } from './object-sides';
import { quarterObjects } from './quarter-objects';
import type { ScreenObject } from './screen-objects.type';

const screenObjects = (screen: HandScreen, ground: WalkGround, tiles: LiveTiles): ScreenObject[] =>
  quarterObjects(tiles).map((object) => ({
    ...object.found,
    ...floorSpot(screen.origin, { row: object.tile.row + object.floor * SCREEN_TILES, col: object.tile.col }),
    sides: objectSides(screen, ground, object),
  }));

export { screenObjects };

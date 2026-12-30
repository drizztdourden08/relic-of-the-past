/* @layer bridge-wasm @kind logic */
import type { AtlasCheckRecord } from '@rotp/game-data/world-atlas';
import type { AtlasChecks, AtlasMoves, AtlasPlaces, MovedPassage } from './atlas-moves.type';
import { cellsAround } from './cells-around';
import { insideOf } from './inside-of';
import { outsideOf } from './outside-of';

const withDoor = (check: AtlasCheckRecord, passages: readonly MovedPassage[]): AtlasCheckRecord => {
  const passage = passages.find(({ moved: { leadsTo } }) => check.place === insideOf(leadsTo) && check.door?.place === outsideOf(leadsTo));
  return passage ? { ...check, door: passage.doorstep } : check;
};

const moveChecks = (
  places: AtlasPlaces, checks: AtlasChecks, { spots = {} }: AtlasMoves, passages: readonly MovedPassage[],
): AtlasChecks => Object.fromEntries(Object.entries(checks).map(([id, check]) => {
  const spot = spots[id];
  return [id, spot ? cellsAround(places, spot) : withDoor(check, passages)];
}));

export { moveChecks };

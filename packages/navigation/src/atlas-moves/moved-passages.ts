/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId, AtlasWay } from '@rotp/game-data/world-atlas';
import type { AtlasDoor, AtlasMoves, AtlasPlaces, MovedPassage } from './atlas-moves.type';
import { NOWHERE } from './atlas-moves.constants';
import { insideOf } from './inside-of';
import { isWayIn } from './is-way-in';
import { isWayOut } from './is-way-out';
import { outsideOf } from './outside-of';

type IsWay = (place: AtlasPlaceId, way: AtlasWay, door: AtlasDoor) => boolean;

const waysOf = (places: AtlasPlaces, place: AtlasPlaceId, door: AtlasDoor, isWay: IsWay): readonly AtlasWay[] =>
  (places[place]?.ways ?? []).filter((way) => isWay(place, way, door));

const movedPassages = (places: AtlasPlaces, { doors = [] }: AtlasMoves): readonly MovedPassage[] => doors.map((moved) => {
  const { door, leadsTo, isUnknown } = moved;
  if (isUnknown) return { moved, into: null, back: null, doorstep: NOWHERE };
  const [into = null] = waysOf(places, outsideOf(leadsTo), leadsTo, isWayIn);
  const [back = null] = waysOf(places, insideOf(door), door, isWayOut);
  const doorstep = { place: outsideOf(door), cells: waysOf(places, outsideOf(door), door, isWayIn).map(({ from }) => from) };
  return { moved, into, back, doorstep };
});

export { movedPassages };

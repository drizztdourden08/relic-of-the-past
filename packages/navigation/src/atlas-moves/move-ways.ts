/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId, AtlasPlaceRecord, AtlasWay } from '@rotp/game-data/world-atlas';
import type { MovedPassage } from './atlas-moves.type';
import { CAME, NEEDS_OF_THE_PLACE } from './atlas-moves.constants';
import { isWayIn } from './is-way-in';
import { isWayOut } from './is-way-out';
import { outsideOf } from './outside-of';

const needsIn = ({ needs = [] }: AtlasWay, { moved, into }: MovedPassage): readonly string[] => [
  ...(NEEDS_OF_THE_PLACE.has(moved.door.entrance) ? [] : needs),
  ...(NEEDS_OF_THE_PLACE.has(moved.leadsTo.entrance) ? into?.needs ?? [] : []),
];

const wayIn = (way: AtlasWay, passage: MovedPassage): AtlasWay[] => {
  const { moved, into } = passage;
  return into ? [{ ...way, to: into.to, land: into.land, entrance: moved.leadsTo.entrance, needs: needsIn(way, passage) }] : [];
};

const wayOut = (way: AtlasWay, { moved, back }: MovedPassage): AtlasWay[] => {
  if (!back) return [];
  const needs = way.needs?.map((need) => (need.startsWith(CAME) ? `${CAME}${outsideOf(moved.door)}` : need));
  return [{ ...way, to: back.to, land: back.land, ...(needs ? { needs } : {}) }];
};

const moveWay = (place: AtlasPlaceId, way: AtlasWay, passages: readonly MovedPassage[]): AtlasWay[] => {
  const inwards = passages.find(({ moved }) => isWayIn(place, way, moved.door));
  if (inwards) return wayIn(way, inwards);
  const outwards = passages.find(({ moved }) => isWayOut(place, way, moved.leadsTo));
  return outwards ? wayOut(way, outwards) : [way];
};

const moveWays = (place: AtlasPlaceId, record: AtlasPlaceRecord, passages: readonly MovedPassage[]): AtlasPlaceRecord => {
  const ways = record.ways.flatMap((way) => moveWay(place, way, passages));
  return ways.every((way, at) => way === record.ways[at]) && ways.length === record.ways.length ? record : { ...record, ways };
};

export { moveWays };

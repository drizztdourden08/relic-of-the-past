/* @layer bridge-wasm @kind logic */
import type { AtlasFile, AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasGraph, AtlasPlace, NodeAt } from './atlas-graph.type';
import { cellNeeds } from './cell-needs';
import { edgeList } from './edge-list';
import { linkBorders } from './link-borders';
import { linkSteps } from './link-steps';
import { linkWays } from './link-ways';
import { needTable } from './need-table';
import { readPlaces } from './read-places';
import { worldGrid } from './world-grid';
import type { WorldGrid } from './world-grid';

const mirrorOf = ({ light, dark }: WorldGrid, count: number, doorsteps: ReadonlySet<number>): Int32Array => {
  const mirror = new Int32Array(count).fill(-1);
  dark.forEach((node, at) => {
    if (node >= 0 && !doorsteps.has(node)) mirror[node] = light[at] ?? -1;
  });
  return mirror;
};

const buildAtlasGraph = (files: readonly AtlasFile[]): AtlasGraph => {
  const records = files.flatMap(({ places }) => Object.entries(places));
  const { places, place, cell, swims } = readPlaces(records);
  const placeOf = new Map(places.map(({ id }, at) => [id, at]));
  const nodeAt: NodeAt = (id, at) => places[placeOf.get(id) ?? -1]?.nodes[at] ?? -1;
  const grid = worldGrid(places);
  const needs = needTable();
  const need = new Uint16Array(place.length);
  const edges = edgeList();
  records.forEach(([, record]: readonly [string, AtlasPlaceRecord], at) => {
    const head = places[at] as AtlasPlace;
    cellNeeds(record, head, needs, need);
    linkSteps(record, head, swims, edges);
    linkBorders(record, head, { grid, edges, placeAt: place });
    linkWays(record, head, nodeAt, needs, edges);
  });
  return {
    places,
    placeOf,
    count: place.length,
    place: Uint16Array.from(place),
    cell: Uint16Array.from(cell),
    swims: Uint8Array.from(swims),
    need,
    needs: needs.names,
    ...edges.pack(place.length),
    mirror: mirrorOf(grid, place.length, new Set(records.flatMap(([id, { ways }]) => ways.map(({ from }) => nodeAt(id, from))))),
    flights: files.flatMap(({ flights = [] }) => flights.map(({ place: id, cell: at }) => nodeAt(id, at))).filter((node) => node >= 0),
  };
};

export { buildAtlasGraph };

/* @layer bridge-wasm @kind logic */
import type { AtlasFile } from '@rotp/game-data/world-atlas';
import type { AtlasGraph, NodeAt } from './atlas-graph.type';
import { cellNeeds } from './cell-needs';
import { doorSteps } from './door-steps';
import { edgeList } from './edge-list';
import type { GraphParts, LinkPlace } from './graph-parts.type';
import { linkBorders } from './link-borders';
import { linkMoves } from './link-moves';
import { linkSteps } from './link-steps';
import { linkWays } from './link-ways';
import { mirrorOf } from './mirror-of';
import { needTable } from './need-table';
import { readPlaces } from './read-places';
import { valueAt } from './value-at';
import { worldGrid } from './world-grid';

const buildAtlasGraph = (files: readonly AtlasFile[]): AtlasGraph => {
  const records = files.flatMap(({ places }) => Object.entries(places));
  const { places, place, cell, swims } = readPlaces(records);
  const placeOf = new Map(places.map(({ id }, at) => [id, at]));
  const nodeAt: NodeAt = (id, at) => {
    const found = places[placeOf.get(id) ?? -1];
    return found ? valueAt(found.nodes, at, -1) : -1;
  };
  const need = new Uint16Array(place.length);
  const parts: GraphParts = { edges: edgeList(), needs: needTable(), need, grid: worldGrid(places), swims, placeAt: place, nodeAt };
  const links: readonly LinkPlace[] = [cellNeeds, linkSteps, linkMoves, linkBorders, linkWays];
  records.forEach(([, record], at) => {
    const head = places[at];
    if (head) links.forEach((link) => link(record, head, parts));
  });
  return {
    places,
    placeOf,
    count: place.length,
    place: Uint16Array.from(place),
    cell: Uint16Array.from(cell),
    swims: Uint8Array.from(swims),
    need,
    needs: parts.needs.names,
    ...parts.edges.pack(place.length),
    mirror: mirrorOf(parts.grid, place.length, doorSteps(records, nodeAt)),
    flights: files.flatMap(({ flights = [] }) => flights.map(({ place: id, cell: at }) => nodeAt(id, at))).filter((node) => node >= 0),
  };
};

export { buildAtlasGraph };

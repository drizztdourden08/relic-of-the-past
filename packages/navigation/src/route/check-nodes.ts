/* @layer bridge-wasm @kind logic */
import type { AtlasCheckRecord } from '@rotp/game-data/world-atlas';
import type { AtlasGraph } from '../atlas';

const checkNodes = ({ places, placeOf }: AtlasGraph, { place: id, cells }: AtlasCheckRecord): number[] => {
  const place = places[placeOf.get(id) ?? -1];
  if (!place) return [];
  const nodes = cells.length > 0 ? cells.map((cell) => place.nodes[cell] ?? -1) : [...place.nodes];
  return nodes.filter((node) => node >= 0);
};

export { checkNodes };

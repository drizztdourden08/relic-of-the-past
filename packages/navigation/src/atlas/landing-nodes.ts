/* @layer bridge-wasm @kind logic */
import type { AtlasFile } from '@rotp/game-data/world-atlas';
import type { NodeAt } from './atlas-graph.type';
import { LANDINGS } from './atlas.constants';

const landingNodes = (files: readonly AtlasFile[], nodeAt: NodeAt): readonly number[] => {
  const nodes = new Array<number>(LANDINGS).fill(-1);
  for (const { flights = [] } of files) {
    for (const { landing, place, cell } of flights) nodes[landing] = nodeAt(place, cell);
  }
  return nodes;
};

export { landingNodes };

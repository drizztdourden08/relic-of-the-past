/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId, AtlasPlaceRecord, AtlasWay } from '@rotp/game-data/world-atlas';
import type { NodeAt } from './atlas-graph.type';
import { DOOR_STEP_DEPTH } from './atlas.constants';

const cellsInto = ({ from, walk }: AtlasWay, span: number): number[] => {
  const step = [-span, span, -1, 1][walk] ?? 0;
  return Array.from({ length: DOOR_STEP_DEPTH }, (_none, deep) => from + step * deep);
};

const doorSteps = (records: readonly (readonly [AtlasPlaceId, AtlasPlaceRecord])[], nodeAt: NodeAt): Set<number> =>
  new Set(records.flatMap(([id, { ways, span }]) => ways.flatMap((way) => cellsInto(way, span).map((cell) => nodeAt(id, cell)))));

export { doorSteps };

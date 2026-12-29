/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasEdgeList, AtlasPlace } from './atlas-graph.type';
import { JUMP_COST, STEPS, STEP_COST, SWIM_COST } from './atlas.constants';

const linkSteps = (record: AtlasPlaceRecord, { nodes, span }: AtlasPlace, swims: readonly number[], edges: AtlasEdgeList): void => {
  const walls = new Set((record.walls ?? []).map(([cell, direction]) => cell * STEPS.length + direction));
  const size = span * span;
  for (let cell = 0; cell < nodes.length; cell += 1) {
    const node = nodes[cell] ?? -1;
    if (node < 0) continue;
    const row = Math.floor((cell % size) / span);
    const column = cell % span;
    STEPS.forEach(([down, right], direction) => {
      const [toRow, toColumn] = [row + down, column + right];
      if (toRow < 0 || toColumn < 0 || toRow >= span || toColumn >= span || walls.has(cell * STEPS.length + direction)) return;
      const next = nodes[cell + down * span + right] ?? -1;
      if (next >= 0) edges.add(node, next, swims[next] ? SWIM_COST : STEP_COST);
    });
  }
  const jump = edges.passageOf({ kind: 'jump', way: null });
  for (const [from, to, cost] of record.moves ?? []) {
    const [source, target] = [nodes[from] ?? -1, nodes[to] ?? -1];
    if (source >= 0 && target >= 0) edges.add(source, target, cost, 0, cost === JUMP_COST ? jump : 0);
  }
};

export { linkSteps };

/* @layer bridge-wasm @kind logic */
import type { AtlasPassage } from './atlas-graph.type';
import type { AtlasEdge, AtlasEdgeList, EdgeTable } from './edge-list.type';
import { valueAt } from './value-at';

const firstOf = (list: readonly AtlasEdge[], count: number): Uint32Array => {
  const first = new Uint32Array(count + 1);
  for (const { from } of list) first[from + 1] = valueAt(first, from + 1) + 1;
  for (let at = 0; at < count; at += 1) first[at + 1] = valueAt(first, at + 1) + valueAt(first, at);
  return first;
};

const packed = (list: readonly AtlasEdge[], passages: readonly AtlasPassage[], count: number): EdgeTable => {
  const first = firstOf(list, count);
  const free = first.slice();
  const table: EdgeTable = {
    first,
    to: new Uint32Array(list.length),
    cost: new Uint16Array(list.length),
    edgeNeed: new Uint16Array(list.length),
    passage: new Uint16Array(list.length),
    passages,
  };
  for (const { from, to, cost, need = 0, passage = 0 } of list) {
    const slot = valueAt(free, from);
    free[from] = slot + 1;
    table.to[slot] = to;
    table.cost[slot] = cost;
    table.edgeNeed[slot] = need;
    table.passage[slot] = passage;
  }
  return table;
};

const edgeList = (): AtlasEdgeList => {
  const list: AtlasEdge[] = [];
  const passages: AtlasPassage[] = [{ kind: 'edge', way: null }];
  return {
    add: (edge) => list.push(edge),
    passageOf: (entry) => passages.push(entry) - 1,
    pack: (count) => packed(list, passages, count),
  };
};

export { edgeList };

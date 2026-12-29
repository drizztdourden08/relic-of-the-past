/* @layer bridge-wasm @kind logic */
import type { AtlasEdgeList, AtlasGraph, AtlasPassage } from './atlas-graph.type';

type EdgeTable = Pick<AtlasGraph, 'first' | 'to' | 'cost' | 'edgeNeed' | 'passage' | 'passages'>;

interface EdgeCollector extends AtlasEdgeList {
  pack: (count: number) => EdgeTable;
}

const edgeList = (): EdgeCollector => {
  const from: number[] = [];
  const to: number[] = [];
  const cost: number[] = [];
  const need: number[] = [];
  const passage: number[] = [];
  const passages: AtlasPassage[] = [{ kind: 'edge', way: null }];
  return {
    add: (source, target, price, needed = 0, by = 0) => {
      from.push(source);
      to.push(target);
      cost.push(price);
      need.push(needed);
      passage.push(by);
    },
    passageOf: (entry) => passages.push(entry) - 1,
    pack: (count) => {
      const first = new Uint32Array(count + 1);
      for (const source of from) first[source + 1] = (first[source + 1] ?? 0) + 1;
      for (let at = 0; at < count; at += 1) first[at + 1] = (first[at + 1] ?? 0) + (first[at] ?? 0);
      const free = first.slice();
      const table: EdgeTable = {
        first,
        to: new Uint32Array(from.length),
        cost: new Uint16Array(from.length),
        edgeNeed: new Uint16Array(from.length),
        passage: new Uint16Array(from.length),
        passages,
      };
      from.forEach((source, edge) => {
        const slot = free[source] ?? 0;
        free[source] = slot + 1;
        table.to[slot] = to[edge] ?? 0;
        table.cost[slot] = cost[edge] ?? 0;
        table.edgeNeed[slot] = need[edge] ?? 0;
        table.passage[slot] = passage[edge] ?? 0;
      });
      return table;
    },
  };
};

export { edgeList };

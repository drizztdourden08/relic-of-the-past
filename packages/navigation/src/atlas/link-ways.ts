/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasEdgeList, AtlasPlace, NodeAt } from './atlas-graph.type';
import type { NeedTable } from './need-table';

const linkWays = (record: AtlasPlaceRecord, place: AtlasPlace, nodeAt: NodeAt, needs: NeedTable, edges: AtlasEdgeList): void => {
  for (const way of record.ways) {
    const source = place.nodes[way.from] ?? -1;
    const target = nodeAt(way.to, way.land);
    if (source < 0 || target < 0) continue;
    edges.add(source, target, way.cost, needs.numberOf(way.needs ?? []), edges.passageOf({ kind: way.kind, way }));
  }
};

export { linkWays };

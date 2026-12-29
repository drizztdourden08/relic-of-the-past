/* @layer bridge-wasm @kind types */
import type { AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasPlace, NodeAt } from './atlas-graph.type';
import type { AtlasEdgeList } from './edge-list.type';
import type { NeedTable } from './need-table.type';
import type { WorldGrid } from './world-grid.type';

interface GraphParts {
  edges: AtlasEdgeList;
  needs: NeedTable;
  need: Uint16Array;
  grid: WorldGrid;
  swims: readonly number[];
  placeAt: readonly number[];
  nodeAt: NodeAt;
}

type LinkPlace = (record: AtlasPlaceRecord, place: AtlasPlace, parts: GraphParts) => void;

export type { GraphParts, LinkPlace };

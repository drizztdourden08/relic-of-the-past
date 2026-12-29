/* @layer bridge-wasm @kind types */
import type { AtlasGraph, AtlasPassage } from './atlas-graph.type';

interface AtlasEdge {
  from: number;
  to: number;
  cost: number;
  need?: number;
  passage?: number;
}

type EdgeTable = Pick<AtlasGraph, 'first' | 'to' | 'cost' | 'edgeNeed' | 'passage' | 'passages'>;

interface AtlasEdgeList {
  add: (edge: AtlasEdge) => void;
  passageOf: (passage: AtlasPassage) => number;
  pack: (count: number) => EdgeTable;
}

export type { AtlasEdge, AtlasEdgeList, EdgeTable };

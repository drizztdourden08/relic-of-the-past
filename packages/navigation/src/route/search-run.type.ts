/* @layer bridge-wasm @kind types */
import type { AtlasGraph } from '../atlas';
import type { OpenTable } from './open-table.type';
import type { FoundPath, Possessions } from './route.type';

interface SearchSpot {
  node: number;
  asLink: boolean;
  room: number;
}

interface SearchStep extends SearchSpot {
  spot: number;
  spent: number;
}

interface SearchRun {
  graph: AtlasGraph;
  open: OpenTable;
  has: Possessions;
  reach: (spot: number, price: number, source: number, passage: number) => void;
}

type SearchMove = (step: SearchStep) => void;

interface SearchTrail {
  reach: SearchRun['reach'];
  next: () => SearchStep | null;
  traceBack: (step: SearchStep) => FoundPath;
}

export type { SearchMove, SearchRun, SearchSpot, SearchStep, SearchTrail };

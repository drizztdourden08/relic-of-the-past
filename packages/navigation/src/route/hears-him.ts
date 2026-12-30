/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import { FIRST_SPECIAL_AREA } from './route.constants';
import type { SearchRun, SearchStep } from './search-run.type';

const hearsHim = ({ graph, open, has }: SearchRun, { node, asLink }: SearchStep): boolean => {
  const at = valueAt(graph.place, node);
  const place = graph.places[at];
  if (!place || place.indoors || place.index >= FIRST_SPECIAL_AREA || graph.swims[node] === 1) return false;
  return asLink || !open.isRabbitIn(at) || has.bird?.hearsRabbit === true;
};

export { hearsHim };

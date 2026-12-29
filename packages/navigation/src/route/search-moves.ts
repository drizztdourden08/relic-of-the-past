/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import { edgePrice } from './edge-price';
import { BY_FLUTE, BY_MIRROR, FLUTE_COST, ITEM, MIRROR_COST } from './route.constants';
import type { SearchMove, SearchRun } from './search-run.type';

const walking = ({ graph, open, reach }: SearchRun): SearchMove => ({ node, spent }) => {
  const end = valueAt(graph.first, node + 1);
  for (let edge = valueAt(graph.first, node); edge < end; edge += 1) {
    const price = edgePrice(graph, open, edge, node);
    if (price >= 0) reach(valueAt(graph.to, edge), spent + price, node, valueAt(graph.passage, edge));
  }
};

const mirroring = ({ graph, open, reach }: SearchRun): SearchMove => ({ node, spent }) => {
  const twin = valueAt(graph.mirror, node, -1);
  if (twin >= 0 && valueAt(open.price, valueAt(graph.need, twin), -1) >= 0) reach(twin, spent + MIRROR_COST, node, BY_MIRROR);
};

const flying = ({ graph, reach }: SearchRun): SearchMove => {
  let isGrounded = true;
  return ({ node, spent }) => {
    const place = graph.places[valueAt(graph.place, node)];
    if (!isGrounded || !place || place.indoors || place.isDarkWorld || graph.swims[node]) return;
    isGrounded = false;
    for (const landing of graph.flights) reach(landing, spent + FLUTE_COST, node, BY_FLUTE);
  };
};

const searchMoves = (run: SearchRun): readonly SearchMove[] => [
  walking(run),
  ...(run.has.items.has(ITEM.mirror) ? [mirroring(run)] : []),
  ...(run.has.items.has(ITEM.flute) ? [flying(run)] : []),
];

export { searchMoves };

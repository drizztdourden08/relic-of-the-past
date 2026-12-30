/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import { edgePrice } from './edge-price';
import { flying } from './flying';
import { isLinkAfter } from './is-link-after';
import { roomAfter } from './room-after';
import { BY_MIRROR, ITEM, MIRROR_COST } from './route.constants';
import type { SearchMove, SearchRun } from './search-run.type';
import { spotOf } from './search-spot';

const walking = ({ graph, open, reach }: SearchRun): SearchMove => (step) => {
  const { node, spot, spent } = step;
  const end = valueAt(graph.first, node + 1);
  for (let edge = valueAt(graph.first, node); edge < end; edge += 1) {
    const price = edgePrice(graph, open, edge, step);
    if (price < 0) continue;
    const to = valueAt(graph.to, edge);
    const passage = valueAt(graph.passage, edge);
    const after = { node: to, asLink: isLinkAfter(graph, step, to, passage), room: roomAfter(graph, step, to, passage) };
    reach(spotOf(graph.count, after), spent + price, spot, passage);
  }
};

const mirroring = ({ graph, open, reach }: SearchRun): SearchMove => ({ node, spot, spent }) => {
  const twin = valueAt(graph.mirror, node, -1);
  if (twin >= 0 && valueAt(open.price, valueAt(graph.need, twin), -1) >= 0) reach(twin, spent + MIRROR_COST, spot, BY_MIRROR);
};

const searchMoves = (run: SearchRun): readonly SearchMove[] => [
  walking(run),
  ...(run.has.items.has(ITEM.mirror) ? [mirroring(run)] : []),
  ...(run.has.items.has(ITEM.flute) ? [flying(run)] : []),
];

export { searchMoves };

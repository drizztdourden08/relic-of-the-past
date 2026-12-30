/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import type { SearchStep } from './search-run.type';
import { turnsLink } from './turns-link';

const isLinkAfter = (graph: AtlasGraph, { node, asLink }: SearchStep, to: number, passage: number): boolean => {
  if (turnsLink(graph, passage)) return true;
  const [from, target] = [valueAt(graph.place, node), valueAt(graph.place, to)];
  const [here, there] = [graph.places[from], graph.places[target]];
  if (from === target || !here || !there) return asLink;
  if (here.indoors) return there.indoors && asLink;
  return here.isDarkWorld ? asLink && (there.indoors || there.isDarkWorld) : there.indoors;
};

export { isLinkAfter };

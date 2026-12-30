/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import type { OpenTable } from './open-table.type';
import { roomAllows } from './room-allows';
import { SHUT } from './route.constants';
import type { SearchStep } from './search-run.type';
import { turnsLink } from './turns-link';

const goesBlind = ({ places }: AtlasGraph, { sees }: OpenTable, here: number, there: number): boolean =>
  !sees && here !== there && places[there]?.isDarkRoom === true && places[here]?.isDarkRoom === false;

const drowns = (graph: AtlasGraph, { swims }: OpenTable, edge: number, isRabbit: boolean): boolean =>
  graph.swims[valueAt(graph.to, edge)] === 1 && (!swims || (isRabbit && !turnsLink(graph, valueAt(graph.passage, edge))));

const edgePrice = (graph: AtlasGraph, open: OpenTable, edge: number, step: SearchStep): number => {
  if (!roomAllows(graph, open, edge, step)) return SHUT;
  const { node: from, asLink } = step;
  const next = valueAt(graph.to, edge);
  const [here, there] = [valueAt(graph.place, from), valueAt(graph.place, next)];
  const isRabbit = !asLink && open.isRabbitIn(here);
  const prices = isRabbit ? open.rabbitPrice : open.price;
  const cell = valueAt(graph.need, next);
  const [forWay, forCell] = [valueAt(prices, valueAt(graph.edgeNeed, edge), SHUT), valueAt(prices, cell, SHUT)];
  if (forWay < 0 || forCell < 0 || drowns(graph, open, edge, isRabbit) || goesBlind(graph, open, here, there)) return SHUT;
  return valueAt(graph.cost, edge) + forWay + (cell === graph.need[from] ? 0 : forCell);
};

export { edgePrice };

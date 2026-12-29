/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import type { OpenTable } from './open-table.type';
import { SHUT } from './route.constants';

const goesBlind = ({ places }: AtlasGraph, { sees }: OpenTable, here: number, there: number): boolean =>
  !sees && here !== there && places[there]?.isDarkRoom === true && places[here]?.isDarkRoom === false;

const edgePrice = (graph: AtlasGraph, open: OpenTable, edge: number, from: number): number => {
  const next = valueAt(graph.to, edge);
  const [here, there] = [valueAt(graph.place, from), valueAt(graph.place, next)];
  const isRabbit = open.isRabbitIn(here);
  const prices = isRabbit ? open.rabbitPrice : open.price;
  const cell = valueAt(graph.need, next);
  const [forWay, forCell] = [valueAt(prices, valueAt(graph.edgeNeed, edge), SHUT), valueAt(prices, cell, SHUT)];
  const drowns = graph.swims[next] === 1 && (!open.swims || isRabbit);
  if (forWay < 0 || forCell < 0 || drowns || goesBlind(graph, open, here, there)) return SHUT;
  return valueAt(graph.cost, edge) + forWay + (cell === graph.need[from] ? 0 : forCell);
};

export { edgePrice };

/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { nodeQueue } from './node-queue';
import { openTable } from './open-table';
import type { OpenTable } from './open-table';
import { BY_FLUTE, BY_MIRROR, FLUTE_COST, ITEM, MIRROR_COST } from './route.constants';
import type { FoundPath, RouteQuery } from './route.type';

const edgePrice = (graph: AtlasGraph, open: OpenTable, edge: number, from: number): number => {
  const next = graph.to[edge] ?? 0;
  const [here, there] = [graph.place[from] ?? 0, graph.place[next] ?? 0];
  const isRabbit = open.isRabbitIn(here);
  const prices = isRabbit ? open.rabbitPrice : open.price;
  const [asked, cell] = [graph.edgeNeed[edge] ?? 0, graph.need[next] ?? 0];
  const [forWay, asksForCell] = [prices[asked] ?? -1, prices[cell] ?? -1];
  if (forWay < 0 || asksForCell < 0) return -1;
  const forCell = cell === graph.need[from] ? 0 : asksForCell;
  if (graph.swims[next] && (!open.swims || isRabbit)) return -1;
  if (here !== there && !open.sees && graph.places[there]?.isDarkRoom && !graph.places[here]?.isDarkRoom) return -1;
  return (graph.cost[edge] ?? 0) + forWay + forCell;
};

const traceBack = (end: number, before: Int32Array, by: Int16Array, cost: number): FoundPath => {
  const nodes: number[] = [];
  for (let node = end; node >= 0; node = before[node] ?? -1) nodes.push(node);
  nodes.reverse();
  return { nodes, by: nodes.map((node) => by[node] ?? 0), cost };
};

const findPath = (graph: AtlasGraph, { from, targets, has }: RouteQuery): FoundPath | null => {
  const open = openTable(graph, has);
  const goal = new Set(targets);
  const cost = new Uint32Array(graph.count).fill(0xffffffff);
  const before = new Int32Array(graph.count).fill(-1);
  const by = new Int16Array(graph.count);
  const queue = nodeQueue();
  const reach = (node: number, price: number, source: number, passage: number): void => {
    if (price >= (cost[node] ?? 0)) return;
    cost[node] = price;
    before[node] = source;
    by[node] = passage;
    queue.push(price, node);
  };
  let canFly = has.items.has(ITEM.flute);
  const mirrors = has.items.has(ITEM.mirror);
  reach(from, 0, -1, 0);
  for (let next = queue.pop(); next; next = queue.pop()) {
    const [spent, node] = next;
    if (spent !== cost[node]) continue;
    if (goal.has(node)) return traceBack(node, before, by, spent);
    for (let edge = graph.first[node] ?? 0; edge < (graph.first[node + 1] ?? 0); edge += 1) {
      const price = edgePrice(graph, open, edge, node);
      if (price >= 0) reach(graph.to[edge] ?? 0, spent + price, node, graph.passage[edge] ?? 0);
    }
    const twin = graph.mirror[node] ?? -1;
    if (mirrors && twin >= 0 && (open.price[graph.need[twin] ?? 0] ?? -1) >= 0) reach(twin, spent + MIRROR_COST, node, BY_MIRROR);
    const place = graph.places[graph.place[node] ?? 0];
    if (canFly && place && !place.indoors && !place.isDarkWorld && !graph.swims[node]) {
      canFly = false;
      for (const landing of graph.flights) reach(landing, spent + FLUTE_COST, node, BY_FLUTE);
    }
  }
  return null;
};

export { findPath };

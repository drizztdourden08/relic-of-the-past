/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { passageBy } from './passage-by';

const needsOfStep = (graph: AtlasGraph, node: number, by: number): string[] => {
  const ofCell = graph.needs[valueAt(graph.need, node)];
  const ofWay = passageBy(graph, by)?.way?.needs;
  return [...(ofCell ? [ofCell] : []), ...(ofWay ? ofWay : [])].flatMap((joined) => joined.split('+'));
};

export { needsOfStep };

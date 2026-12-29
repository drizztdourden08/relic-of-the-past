/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';

const edgeNeeds = (graph: AtlasGraph, from: number, to: number): string[] => {
  const needs: string[] = [];
  for (let edge = valueAt(graph.first, from); edge < valueAt(graph.first, from + 1); edge += 1) {
    if (graph.to[edge] !== to) continue;
    const need = graph.needs[valueAt(graph.edgeNeed, edge)];
    if (!need) return [];
    needs.push(...need.split('+'));
  }
  return needs;
};

export { edgeNeeds };

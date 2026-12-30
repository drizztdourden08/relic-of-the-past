/* @layer renderer-lib @kind logic */
import { checkNodes } from '@rotp/navigation';
import type { AtlasGraph } from '@rotp/navigation';
import { cellsBeside } from './cells-beside';
import type { CheckAim } from './check-targets.type';

const checkTargets = (graph: AtlasGraph, { record, spot, here, has }: CheckAim): number[] => {
  const beside = spot === undefined ? [] : checkNodes(graph, { place: `room:${spot.room}`, cells: cellsBeside(spot) }, here, has);
  return beside.length > 0 ? beside : checkNodes(graph, record, here, has);
};

export { checkTargets };

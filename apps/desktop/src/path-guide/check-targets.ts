/* @layer renderer-lib @kind logic */
import type { AtlasCheckRecord } from '@rotp/game-data/world-atlas';
import { checkNodes } from '@rotp/navigation';
import type { AtlasGraph } from '@rotp/navigation';
import type { CheckSpot } from '@rotp/randomizer';
import { cellsBeside } from './cells-beside';

const checkTargets = (graph: AtlasGraph, record: AtlasCheckRecord, spot: CheckSpot | undefined): number[] => {
  const beside = spot === undefined ? [] : checkNodes(graph, { place: `room:${spot.room}`, cells: cellsBeside(spot) });
  return beside.length > 0 ? beside : checkNodes(graph, record);
};

export { checkTargets };

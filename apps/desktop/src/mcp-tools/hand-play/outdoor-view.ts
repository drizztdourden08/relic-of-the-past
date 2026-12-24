/* @layer renderer-app @kind logic */
import { devMemory, OW_EVENT_BASE, readLiveTiles } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import type { OutdoorView } from '@rotp/navigation';
import { quarterInArea } from './quarter-in-area';

const outdoorView = (core: DevCore, report: TeleportReport, screenIndex: number): OutdoorView | null => {
  if (report.indoors) return null;
  const tiles = readLiveTiles(core, { ...report, inArea: quarterInArea(screenIndex, report.index) });
  const attrs = tiles?.floors[0];
  if (!tiles?.blocks || !attrs) return null;
  const eventByte = devMemory.read(core, 'save', OW_EVENT_BASE + report.index);
  return { area: report.index, eventByte, attrs, blocks: tiles.blocks };
};

export { outdoorView };

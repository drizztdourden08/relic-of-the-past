/* @layer renderer-app @kind logic */
import { devMemory, OW_EVENT_BASE, readLiveTiles } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import type { OutdoorView } from '@rotp/navigation';

const outdoorView = (core: DevCore, report: TeleportReport): OutdoorView | null => {
  if (report.indoors) return null;
  const blocks = readLiveTiles(core, report)?.blocks;
  if (!blocks) return null;
  return { area: report.index, eventByte: devMemory.read(core, 'save', OW_EVENT_BASE + report.index), blocks };
};

export { outdoorView };

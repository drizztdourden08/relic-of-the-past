/* @layer renderer-app @kind logic */
import { devMemory, OW_EVENT_BASE } from '@rotp/game-core';
import type { DevCore, LiveTiles, TeleportReport } from '@rotp/game-core';
import type { OutdoorView } from '@rotp/navigation';

const outdoorView = (core: DevCore, { indoors, index }: TeleportReport, tiles: LiveTiles | null | undefined): OutdoorView | null => {
  const attrs = tiles?.floors[0];
  if (indoors || !tiles?.blocks || !attrs) return null;
  const eventByte = devMemory.read(core, 'save', OW_EVENT_BASE + index);
  return { area: index, eventByte, attrs, blocks: tiles.blocks };
};

export { outdoorView };

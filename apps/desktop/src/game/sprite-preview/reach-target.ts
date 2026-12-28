/* @layer bridge-wasm @kind logic */
import { devTeleport, statusSet, teleportTo } from '@rotp/game-core';
import { holdItem } from './hold-item';
import { PREVIEW_STAGES, SETTLE_FRAMES } from './sprite-preview.constants';
import type { PreviewPlace, PreviewReach } from './sprite-preview.type';
import { standByTarget } from './stand-by-target';

const reachTarget = ({ module, target, screens }: PreviewPlace): PreviewReach | null => {
  if (target?.item) return holdItem(module, target);
  let last: PreviewReach | null = null;
  for (const stage of PREVIEW_STAGES) {
    statusSet(module, 'stage', stage, true);
    for (const screen of screens) {
      if (!teleportTo(module, { screen, reload: true }).ok) continue;
      devTeleport.runFrames(module, SETTLE_FRAMES);
      if (!target || standByTarget(module, target)) return { screen, found: true };
      last = { screen, found: false };
    }
  }
  return last;
};

export { reachTarget };

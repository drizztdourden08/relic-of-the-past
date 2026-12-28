/* @layer bridge-wasm @kind logic */
import { devTeleport, statusSet, teleportTo } from '@rotp/game-core';
import { enterQuarter } from './enter-quarter';
import { equipLink } from './equip-link';
import { hiddenAreaOf } from './hidden-area-of';
import { holdItem } from './hold-item';
import { PREVIEW_PLACES, PREVIEW_STAGES, SETTLE_FRAMES } from './sprite-preview.constants';
import type { PreviewPlace, PreviewReach } from './sprite-preview.type';
import { standByTarget } from './stand-by-target';

const reachTarget = ({ module, target, screens }: PreviewPlace): PreviewReach | null => {
  equipLink(module);
  if (target?.item) return holdItem(module, target);
  const hidden = target ? hiddenAreaOf(target) : undefined;
  let last: PreviewReach | null = null;
  for (const stage of PREVIEW_STAGES) {
    statusSet(module, 'stage', stage, true);
    for (const screen of screens.slice(0, PREVIEW_PLACES)) {
      if (!teleportTo(module, { screen: hidden ?? screen, reload: true }).ok) continue;
      devTeleport.runFrames(module, SETTLE_FRAMES);
      if (target) enterQuarter(module, target);
      if (!target || standByTarget(module, target)) return { screen, found: true };
      last = { screen, found: false };
    }
  }
  return last;
};

export { reachTarget };

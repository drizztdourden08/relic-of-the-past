/* @layer bridge-wasm @kind logic */
import { statusSet } from '@rotp/game-core';
import { equipLink } from './equip-link';
import { holdItem } from './hold-item';
import { PREVIEW_PLACES, PREVIEW_STAGES } from './sprite-preview.constants';
import type { PreviewPlace, PreviewReach } from './sprite-preview.type';
import { visitScreen } from './visit-screen';

const reachTarget = (place: PreviewPlace): PreviewReach | null => {
  const { module, target, screens } = place;
  equipLink(module);
  if (target?.item) return holdItem(module, target);
  let last: PreviewReach | null = null;
  for (const stage of PREVIEW_STAGES) {
    statusSet(module, 'stage', stage, true);
    for (const screen of screens.slice(0, PREVIEW_PLACES)) {
      const reach = visitScreen(place, screen);
      if (reach?.found) return reach;
      last = reach ?? last;
    }
  }
  return last;
};

export { reachTarget };

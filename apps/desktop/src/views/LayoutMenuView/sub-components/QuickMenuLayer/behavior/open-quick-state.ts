/* @layer renderer-hud @kind logic */
import { openQuick } from '@rotp/hud';
import type { HudQuickSource, HudQuickState } from '@rotp/hud';
import { quickMemory } from './quick-memory';

const openQuickState = (source: HudQuickSource): HudQuickState => {
  try {
    return openQuick(source, quickMemory.get(source.quick));
  } catch {
    return { open: true, entry: null };
  }
};

export { openQuickState };

/* @layer renderer-hud @kind logic */
import type { HudQuickMenu, HudQuickState } from '@rotp/hud';

const quickMemory = new WeakMap<HudQuickMenu, HudQuickState>();

export { quickMemory };

/* @layer renderer-hud @kind logic */
import type { HudMenu, HudMenuState } from '@rotp/hud';

const menuMemory = new WeakMap<HudMenu, HudMenuState>();

export { menuMemory };

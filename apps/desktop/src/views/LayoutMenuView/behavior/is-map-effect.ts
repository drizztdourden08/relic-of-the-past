/* @layer renderer-hud @kind logic */
import type { HudMapEffect, HudMenuEffect, HudWorldEffect } from '@rotp/hud';
import { MAP_EFFECTS } from '../LayoutMenuView.constants';

const isMapEffect = (effect: HudMenuEffect): effect is HudMapEffect | HudWorldEffect => MAP_EFFECTS.has(effect.do);

export { isMapEffect };

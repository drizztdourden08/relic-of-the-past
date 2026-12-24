/* @layer shared-types @kind types */
import type { HudPress } from './hud-action.type';

interface HudFocusNeighbours { up?: string; down?: string; left?: string; right?: string }

interface HudFocus {
  when?: string;
  start?: string;
  neighbours?: HudFocusNeighbours;
  presses?: HudPress[];
}

export type { HudFocus, HudFocusNeighbours };

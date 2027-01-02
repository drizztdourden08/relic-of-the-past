/* @layer renderer-hud @kind logic */
import type { HudMenuEffect } from '@rotp/hud';

const assignmentKey = (effect: HudMenuEffect | null): string | null =>
  effect?.do === 'assign' || effect?.do === 'unassign' ? [effect.do, effect.list, effect.entry, effect.slot].join('/') : null;

export { assignmentKey };

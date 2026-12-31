/* @layer renderer-hud @kind logic */
import type { HudFilesEffect, HudMenuEffect } from '@rotp/hud';

const isFilesEffect = (effect: HudMenuEffect): effect is HudFilesEffect => (
  effect.do === 'file-line' || effect.do === 'letter' || effect.do === 'name-key'
);

export { isFilesEffect };

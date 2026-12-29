/* @layer shared-hud @kind logic */
import type { HudCap } from '../../types/hud-cap';
import type { Scope } from '../engine.type';
import { bakeFields } from './bake-fields';
import { CAP_LETTER_VALUES, CAP_VALUES } from './bake-part.constants';

const bakeCap = (cap: HudCap, scope: Scope): HudCap => {
  const baked = bakeFields(cap, CAP_VALUES, scope);
  return baked.letter ? { ...baked, letter: bakeFields(baked.letter, CAP_LETTER_VALUES, scope) } : baked;
};

export { bakeCap };

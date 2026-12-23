/* @layer shared-hud @kind logic */
import { bakeGate } from './bake-gate';
import type { HudFocus } from '../../types/hud-interact';
import type { Scope } from '../engine.type';

const bakeFocus = (focus: HudFocus, scope: Scope): HudFocus => ({
  ...focus,
  ...(focus.when !== undefined ? { when: bakeGate(focus.when, scope) } : {}),
  ...(focus.start !== undefined ? { start: bakeGate(focus.start, scope) } : {}),
});

export { bakeFocus };

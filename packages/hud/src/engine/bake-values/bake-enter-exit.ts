/* @layer shared-hud @kind logic */
import { bakeFields } from './bake-fields';
import type { HudEnterExitTransition } from '../../types/hud-motion';
import type { Scope } from '../engine.type';

const bakeEnterExit = (spec: HudEnterExitTransition, scope: Scope): HudEnterExitTransition => (
  bakeFields(spec, ['duration', 'distance'], scope)
);

export { bakeEnterExit };

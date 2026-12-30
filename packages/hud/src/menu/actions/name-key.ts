/* @layer shared-hud @kind logic */
import type { HudMenuStep } from '../menu-event.type';
import type { HudMenuState } from '../menu-state.type';
import { stay } from './stay';

const nameKey = (state: HudMenuState, key: string | undefined): HudMenuStep => (
  key === undefined ? stay(state) : { state, effect: { do: 'name-key', key } }
);

export { nameKey };

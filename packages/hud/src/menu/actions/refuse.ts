/* @layer shared-hud @kind logic */
import type { HudMenuStep } from '../menu-event.type';
import type { HudMenuState } from '../menu-state.type';
import type { EntryTarget } from './entry-target.type';

const refuse = (state: HudMenuState, { list, entry }: EntryTarget): HudMenuStep => (
  { state, effect: { do: 'refused', list, entry: entry.id } }
);

export { refuse };

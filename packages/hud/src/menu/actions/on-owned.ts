/* @layer shared-hud @kind logic */
import { refuse } from './refuse';
import { stay } from './stay';
import { underCursor } from './under-cursor';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';
import type { EntryTarget } from './entry-target.type';

const onOwned = (moment: MenuMoment, act: (target: EntryTarget) => HudMenuStep): HudMenuStep => {
  const target = underCursor(moment);
  if (!target) return stay(moment.state);
  return target.entry.numbers.owned ? act(target) : refuse(moment.state, target);
};

export { onOwned };

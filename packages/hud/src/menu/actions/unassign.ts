/* @layer shared-hud @kind logic */
import { stay } from './stay';
import { underCursor } from './under-cursor';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';

const unassign = (moment: MenuMoment): HudMenuStep => {
  const { state } = moment;
  const target = underCursor(moment);
  const slot = target?.entry.numbers.slot ?? 0;
  if (!target || slot <= 0) return stay(state);
  return { state, effect: { do: 'unassign', list: target.list, entry: target.entry.id, slot } };
};

export { unassign };

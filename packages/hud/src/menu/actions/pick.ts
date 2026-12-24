/* @layer shared-hud @kind logic */
import { onOwned } from './on-owned';
import { refuse } from './refuse';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';

const pick = (moment: MenuMoment): HudMenuStep => onOwned(moment, (target) => {
  const { state, numbers, located } = moment;
  if (numbers.slot_count === 0) return refuse(state, target);
  const picked = { list: target.list, entry: target.entry.id };
  const home = located?.address ?? null;
  return { state: { ...state, picked: { ...picked, home } }, effect: { do: 'pick', ...picked } };
});

export { pick };

/* @layer shared-hud @kind logic */
import { onOwned } from './on-owned';
import { stay } from './stay';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';

const carry = (moment: MenuMoment): HudMenuStep => onOwned(moment, ({ list, entry }) => {
  const { state, located } = moment;
  return stay({ ...state, picked: { list, entry: entry.id, home: located?.address ?? null, moving: true } });
});

export { carry };

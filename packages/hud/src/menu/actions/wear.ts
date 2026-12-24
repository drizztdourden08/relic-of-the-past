/* @layer shared-hud @kind logic */
import { onOwned } from './on-owned';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';

const wear = (moment: MenuMoment): HudMenuStep => onOwned(moment, ({ list, entry }) => ({
  state: moment.state, effect: { do: 'wear', list, entry: entry.id, on: list === 'gear' || !entry.numbers.worn },
}));

export { wear };

/* @layer shared-hud @kind logic */
import { closePanel } from '../panels';
import { WORN_LISTS } from './choose.constants';
import { onOwned } from './on-owned';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';

const choose = (moment: MenuMoment): HudMenuStep => onOwned(moment, ({ list, entry }) => ({
  state: closePanel(moment),
  effect: WORN_LISTS.has(list) ? { do: 'wear', list, entry: entry.id, on: true } : { do: 'pick', list, entry: entry.id },
}));

export { choose };

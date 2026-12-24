/* @layer shared-hud @kind logic */
import { onOwned } from './on-owned';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';

const use = (moment: MenuMoment): HudMenuStep => onOwned(moment, ({ list, entry }) => (
  { state: moment.state, effect: { do: 'use', list, entry: entry.id } }
));

export { use };

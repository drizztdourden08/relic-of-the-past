/* @layer shared-hud @kind logic */
import { groundEntries } from '../entries';
import { sortedList } from '../sorting';
import { endAssigning } from './end-assigning';
import { stay } from './stay';
import { swapped } from './swapped';
import { underCursor } from './under-cursor';
import type { HudMenuStep } from '../menu-event.type';
import type { PressStep } from '../moment.type';

const place = (step: PressStep): HudMenuStep => {
  const { moment } = step;
  const { state: { picked }, located } = moment;
  const target = underCursor(moment);
  if (!picked || !target || !located || target.list !== picked.list) return stay(moment.state);
  const down = endAssigning(step);
  const { list: from, entry: { id } } = target;
  const list = sortedList(moment, from);
  const own = list?.sorts?.find((sort) => sort.own === true);
  if (id === picked.entry || !list || !own) return stay(down);
  const shown = groundEntries(list, moment, located.level).map((entry) => entry.id);
  return stay({
    ...down,
    orders: { ...down.orders, [from]: swapped(shown, picked.entry, id) },
    sorts: { ...down.sorts, [from]: own.id },
  });
};

export { place };

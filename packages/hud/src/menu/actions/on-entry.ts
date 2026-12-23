/* @layer shared-hud @kind logic */
import { stay } from './stay';
import { underCursor } from './entry-target';
import type { EntryTarget } from './entry-target';
import type { HudMenuStep } from '../menu-event.type';
import type { MenuMoment } from '../moment.type';

const isOwned = ({ entry }: EntryTarget): boolean => (entry.numbers.owned ?? 0) !== 0;

const refused = (moment: MenuMoment, { list, entry }: EntryTarget): HudMenuStep => ({
  state: moment.state, effect: { do: 'refused', list, entry: entry.id },
});

const onOwned = (moment: MenuMoment, act: (target: EntryTarget) => HudMenuStep): HudMenuStep => {
  const target = underCursor(moment);
  if (!target) return stay(moment.state);
  return isOwned(target) ? act(target) : refused(moment, target);
};

const pick = (moment: MenuMoment): HudMenuStep => onOwned(moment, ({ list, entry }) => {
  if (moment.numbers.slot_count === 0) return refused(moment, { list, entry });
  return { state: { ...moment.state, picked: { list, entry: entry.id } }, effect: { do: 'pick', list, entry: entry.id } };
});

const wear = (moment: MenuMoment): HudMenuStep => onOwned(moment, ({ list, entry }) => ({
  state: moment.state, effect: { do: 'wear', list, entry: entry.id, on: (entry.numbers.worn ?? 0) === 0 },
}));

const use = (moment: MenuMoment): HudMenuStep => onOwned(moment, ({ list, entry }) => ({
  state: moment.state, effect: { do: 'use', list, entry: entry.id },
}));

const unassign = (moment: MenuMoment): HudMenuStep => {
  const target = underCursor(moment);
  const slot = target?.entry.numbers.slot ?? 0;
  if (!target || slot <= 0) return stay(moment.state);
  return { state: moment.state, effect: { do: 'unassign', list: target.list, entry: target.entry.id, slot } };
};

export { isOwned, pick, unassign, use, wear };

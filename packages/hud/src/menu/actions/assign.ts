/* @layer shared-hud @kind logic */
import { endAssigning } from './end-assigning';
import { pickedUp, underCursor } from './entry-target';
import { stay } from './stay';
import type { HudMenuStep } from '../menu-event.type';
import type { PressStep } from '../moment.type';

const assign = (step: PressStep, slot: number): HudMenuStep => {
  const { moment } = step;
  const target = pickedUp(moment) ?? underCursor(moment);
  if (!target || slot <= 0) return stay(moment.state);
  const { list, entry } = target;
  if ((entry.numbers.owned ?? 0) === 0) return { state: moment.state, effect: { do: 'refused', list, entry: entry.id } };
  const held = entry.numbers.slot ?? 0;
  const clear = held > 0 && held !== slot ? [held] : [];
  return { state: endAssigning(step), effect: { do: 'assign', list, entry: entry.id, slot, clear } };
};

export { assign };

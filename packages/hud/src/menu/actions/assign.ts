/* @layer shared-hud @kind logic */
import { endAssigning } from './end-assigning';
import { pickedUp } from './picked-up';
import { refuse } from './refuse';
import { stay } from './stay';
import { underCursor } from './under-cursor';
import type { HudMenuStep } from '../menu-event.type';
import type { PressStep } from '../moment.type';

const slotToClear = (held: number, slot: number): number[] => (held > 0 && held !== slot ? [held] : []);

const assign = (step: PressStep, slot: number, toggle = false): HudMenuStep => {
  const { moment } = step;
  const target = pickedUp(moment) ?? underCursor(moment);
  if (!target || slot <= 0) return stay(moment.state);
  const { list, entry } = target;
  if (!entry.numbers.owned) return refuse(moment.state, target);
  const held = entry.numbers.slot ?? 0;
  const state = endAssigning(step);
  if (toggle && held === slot) return { state, effect: { do: 'unassign', list, entry: entry.id, slot } };
  return { state, effect: { do: 'assign', list, entry: entry.id, slot, clear: slotToClear(held, slot) } };
};

export { assign };

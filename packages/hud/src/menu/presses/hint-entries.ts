/* @layer shared-hud @kind logic */
import { fillWords } from '../../engine/resolve-text';
import { holds } from '../holds';
import { SLOT_PRESSES } from '../menu.constants';
import { pressCandidates } from './press-candidates';
import type { HudMenuPress } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuMoment } from '../moment.type';

const takenBySlots = (on: HudMenuPress, { state, numbers }: MenuMoment): boolean => (
  state.picked !== null && (numbers.slot_count ?? 0) >= SLOT_PRESSES.size && SLOT_PRESSES.has(on)
);

const hintEntries = (moment: MenuMoment): HudMenuEntry[] => {
  const seen = new Set<HudMenuPress>();
  return pressCandidates(moment).flatMap(({ press: { on, when, hint }, scope }) => {
    if (seen.has(on) || takenBySlots(on, moment) || !holds(when, scope.numbers)) return [];
    seen.add(on);
    if (hint === undefined) return [];
    return [{ id: on, numbers: {}, texts: { name: fillWords(hint, scope, moment.words), press: on } }];
  });
};

export { hintEntries };

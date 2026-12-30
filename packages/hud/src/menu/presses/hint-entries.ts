/* @layer shared-hud @kind logic */
import { fillWords } from '../../engine/resolve-text';
import { holds } from '../holds';
import { HELD_WORDS, SLOT_PRESSES } from '../menu.constants';
import { pressCandidates } from './press-candidates';
import type { HudMenuPress, HudWords } from '../../types/hud-interact';
import type { HudMenuEntry, HudMenuScope, HudWordsReader } from '../menu-data.type';
import type { MenuMoment } from '../moment.type';

const takenBySlots = (on: HudMenuPress, { numbers }: MenuMoment): boolean => (
  numbers.assigning === 1 && (numbers.slot_count ?? 0) >= SLOT_PRESSES.size && SLOT_PRESSES.has(on)
);

const hintName = (hint: HudWords, on: HudMenuPress, scope: HudMenuScope, words?: HudWordsReader): string => {
  const name = fillWords(hint, scope, words);
  if (on !== 'stick-right' || scope.numbers.second_by_hold !== 1) return name;
  return fillWords(HELD_WORDS, { ...scope, texts: { held: name } }, words);
};

const hintEntries = (moment: MenuMoment): HudMenuEntry[] => {
  const seen = new Set<HudMenuPress>();
  return pressCandidates(moment).flatMap(({ press: { on, when, hint }, scope }) => {
    if (seen.has(on) || takenBySlots(on, moment) || !holds(when, scope.numbers)) return [];
    seen.add(on);
    if (hint === undefined) return [];
    return [{ id: on, numbers: {}, texts: { name: hintName(hint, on, scope, moment.words), press: on } }];
  });
};

export { hintEntries };

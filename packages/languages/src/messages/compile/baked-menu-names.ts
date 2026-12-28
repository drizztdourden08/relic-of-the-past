/* @layer shared-game @kind logic */
import type { ScreenPayload } from '@rotp/asset-extraction';
import { closestLetters } from '../names/fit/closest-letters';
import { fitMenuName } from '../names/fit/fit-menu-name';
import type { FitResult } from '../names/fit/fit.type';
import { menuReader } from '../names/fit/menu-reader';
import { fullMenuText } from '../names/menu/full-menu-text';
import { menuMarks } from '../names/menu/menu-marks';
import { decodePauseEntry } from '../pack-set/decode-pause-entry';
import { WORDS_PER_ENTRY } from '../pack-set/names-from-screens.constants';
import type { PauseTables } from './baked-menu-names.type';
import type { BakedMenuNames, NameBake } from './compile.type';
import { withMenuArt } from './menu-art';
import { pauseEntryWords } from './pause-entry-words';
import type { MenuLines } from './pause-entry-words.type';
import type { PauseSlot } from './pause-slot.type';
import { pauseSlotsOf } from './pause-slots';

const writePlace = (screens: ScreenPayload, written: PauseTables, place: PauseSlot, name: MenuLines): void => {
  const source = written[place.table] ?? screens.pauseText[place.table];
  const start = place.entry * WORDS_PER_ENTRY;
  if (start + WORDS_PER_ENTRY > source.length) return;
  if (name.marks.size === 0 && decodePauseEntry(source, place.entry) === name.lines.join(' ')) return;

  const table = written[place.table] ?? Uint16Array.from(source);
  table.set(pauseEntryWords(table.subarray(start, start + WORDS_PER_ENTRY), name), start);
  written[place.table] = table;
};

const bakedMenuNames = (screens: ScreenPayload | undefined, bake: NameBake): BakedMenuNames => {
  const report: FitResult[] = [];
  if (!screens) return { screens, report };
  const written: PauseTables = {};

  for (const entry of bake.index.values()) {
    const full = fullMenuText(entry, bake.rules);
    if (full === null) continue;
    const plain = closestLetters(full, menuReader);
    const { status, lines, detail } = fitMenuName(plain);
    const name: MenuLines = { lines, marks: menuMarks(full, plain), language: bake.rules.language };
    for (const menuSlot of entry.declaration.menuSlots) {
      const places = pauseSlotsOf(menuSlot);
      if (status === 'fits') places.forEach((place) => writePlace(screens, written, place, name));
      else if (places.length > 0) report.push({ where: { menuSlot }, status, names: [entry.declaration.key], ...(detail ? { detail } : {}) });
    }
  }

  if (Object.keys(written).length === 0) return { screens, report };
  return { screens: withMenuArt({ ...screens, pauseText: { ...screens.pauseText, ...written } }), report };
};

export { bakedMenuNames };

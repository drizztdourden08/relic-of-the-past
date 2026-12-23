/* @layer shared-game @kind logic */
import type { PauseTable, ScreenPayload } from '@rotp/asset-extraction';
import { fitMenuName } from '../names/fit/fit-menu-name';
import type { FitResult } from '../names/fit/fit.type';
import { changedMenuText } from '../names/menu/changed-menu-text';
import { decodePauseEntry } from '../pack-set/decode-pause-entry';
import { WORDS_PER_ENTRY } from '../pack-set/names-from-screens.constants';
import type { BakedMenuNames, NameBake } from './compile.type';
import { pauseEntryWords } from './pause-entry-words';
import { pauseSlotOf } from './pause-slot';

type PauseTables = Partial<Record<PauseTable, Uint16Array>>;

const writeSlot = (screens: ScreenPayload, written: PauseTables, slot: string, lines: string[]): void => {
  const place = pauseSlotOf(slot);
  if (!place) return;
  const source = written[place.table] ?? screens.pauseText[place.table];
  const current = decodePauseEntry(source, place.entry);
  if (current === null || current === lines.join(' ')) return;

  const table = written[place.table] ?? Uint16Array.from(source);
  const start = place.entry * WORDS_PER_ENTRY;
  table.set(pauseEntryWords(table.subarray(start, start + WORDS_PER_ENTRY), lines), start);
  written[place.table] = table;
};

const bakedMenuNames = (screens: ScreenPayload | undefined, bake: NameBake): BakedMenuNames => {
  const report: FitResult[] = [];
  if (!screens) return { screens, report };
  const written: PauseTables = {};

  for (const entry of bake.index.values()) {
    const text = changedMenuText(entry, bake.rules);
    if (text === null) continue;
    const { status, lines, detail } = fitMenuName(text);
    for (const menuSlot of entry.declaration.menuSlots) {
      if (pauseSlotOf(menuSlot) === null) continue;
      if (status === 'fits') writeSlot(screens, written, menuSlot, lines);
      else report.push({ where: { menuSlot }, status, names: [entry.declaration.key], ...(detail ? { detail } : {}) });
    }
  }

  if (Object.keys(written).length === 0) return { screens, report };
  return { screens: { ...screens, pauseText: { ...screens.pauseText, ...written } }, report };
};

export { bakedMenuNames };

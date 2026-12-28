/* @layer shared-game @kind logic */
import type { NameTable } from '../../types';
import { closestLetters } from '../fit/closest-letters';
import { fitMenuName } from '../fit/fit-menu-name';
import { menuReader } from '../fit/menu-reader';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameIndex } from '../resolve/name-index.type';
import { fullMenuText } from './full-menu-text';
import { writeMenuSlot } from './write-menu-slot';

const menuNames = (stored: NameTable, index: NameIndex, rules: GrammarRules): NameTable => {
  const names: NameTable = { items: { ...stored.items }, bottles: { ...stored.bottles }, labels: { ...stored.labels } };
  for (const entry of index.values()) {
    const text = fullMenuText(entry, rules);
    if (text === null || fitMenuName(closestLetters(text, menuReader)).status === 'too-long') continue;
    for (const slot of entry.declaration.menuSlots) writeMenuSlot(names, slot, text);
  }
  return names;
};

export { menuNames };

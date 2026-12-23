/* @layer shared-game @kind logic */
import type { NameTable } from '../../types';
import { fitMenuName } from '../fit/fit-menu-name';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameIndex } from '../resolve/name-index.type';
import { changedMenuText } from './changed-menu-text';
import { writeMenuSlot } from './write-menu-slot';

const menuNames = (stored: NameTable, index: NameIndex, rules: GrammarRules): NameTable => {
  const names: NameTable = { items: { ...stored.items }, bottles: { ...stored.bottles }, labels: { ...stored.labels } };
  for (const entry of index.values()) {
    const text = changedMenuText(entry, rules);
    if (text === null || fitMenuName(text).status !== 'fits') continue;
    for (const slot of entry.declaration.menuSlots) writeMenuSlot(names, slot, text);
  }
  return names;
};

export { menuNames };

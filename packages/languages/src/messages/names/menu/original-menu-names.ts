/* @layer shared-game @kind logic */
import { emptyNameTable } from '../../pack-set/empty-name-table';
import type { NameTable } from '../../types';
import { nameCatalog, originalValue } from '../catalog';
import { languageFamily, rulesFor } from '../grammar';
import { valueText } from '../resolve/value-text';
import { MENU_SHAPE } from './changed-menu-text.constants';
import { writeMenuSlot } from './write-menu-slot';

const originalMenuNames = (base: string): NameTable => {
  const names = emptyNameTable();
  const family = languageFamily(base);
  if (family === null || family === 'en') return names;
  const rules = rulesFor(base);
  for (const { key, menuSlots } of nameCatalog.all()) {
    const value = originalValue(key, family);
    if (value === null) continue;
    const text = valueText(value, MENU_SHAPE, rules);
    for (const slot of menuSlots) writeMenuSlot(names, slot, text);
  }
  return names;
};

export { originalMenuNames };

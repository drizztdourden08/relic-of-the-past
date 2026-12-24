/* @layer renderer-components @kind logic */
import { ALL_CATEGORIES } from '@app/language-editor/behavior/names';
import type { PackRow } from '../NamesPackPage.type';

const shownPackRows = (rows: PackRow[], query: string, category: string): PackRow[] => {
  const wanted = query.trim().toLowerCase();
  return rows.filter((row) => {
    if (category !== ALL_CATEGORIES && row.category !== category) return false;
    if (wanted === '') return true;
    return [row.label, row.key, ...Object.values(row.values)].some((text) => text.toLowerCase().includes(wanted));
  });
};

export { shownPackRows };

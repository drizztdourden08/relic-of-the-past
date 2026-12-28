/* @layer renderer-components @kind logic */
import { ALL_CATEGORIES } from '@app/language-editor/behavior/names';
import type { PackRow } from '../NamesPackPage.type';

const textsOf = ({ label, key, values, menus }: PackRow): string[] => (
  [label, key, ...Object.values(values), ...Object.values(menus ?? {})]
);

const shownPackRows = (rows: PackRow[], query: string, category: string): PackRow[] => {
  const wanted = query.trim().toLowerCase();
  return rows.filter((row) => {
    if (category !== ALL_CATEGORIES && row.category !== category) return false;
    if (wanted === '') return true;
    return textsOf(row).some((text) => text.toLowerCase().includes(wanted));
  });
};

export { shownPackRows };

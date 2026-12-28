/* @layer renderer-components @kind logic */
import type { NameListRow } from '../names.type';
import type { NameRowFilter } from './name-rows.type';

const matchesQuery = (row: NameListRow, needle: string): boolean => (
  row.key.includes(needle)
  || row.label.toLowerCase().includes(needle)
  || row.value.toLowerCase().includes(needle)
  || (row.was ?? '').toLowerCase().includes(needle)
);

const matchesToggles = (row: NameListRow, filter: NameRowFilter): boolean => {
  if (filter.changed && row.state !== 'changed' && row.was === null) return false;
  if (filter.problem && row.state !== 'problem') return false;
  return !(filter.unused && row.lines > 0);
};

const filterNameRows = (rows: NameListRow[], filter: NameRowFilter): NameListRow[] => {
  const needle = filter.query.trim().toLowerCase();
  return rows.filter((row) => {
    if (filter.category !== 'all' && row.category !== filter.category) return false;
    if (!matchesToggles(row, filter)) return false;
    return needle.length === 0 || matchesQuery(row, needle);
  });
};

export { filterNameRows };

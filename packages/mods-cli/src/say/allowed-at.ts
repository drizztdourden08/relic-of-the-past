/* @layer packages @kind logic */
import { fieldEntryOf } from '../reference/fields/field-entry-of';
import { fieldRows } from '../reference/fields/field-rows';

const allowedAt = (field: string): string => {
  const path = field.replace(/\.\d+(?=\.|$)/g, '[]');
  const rows = fieldRows().filter((row) => row.path === path || row.path === path.replace(/\[\]$/, ''));
  const [row] = rows;
  const entry = fieldEntryOf(field);
  if (row === undefined) return 'see `rotp-mod guide mod-json`';
  const isList = row.type.startsWith('list') && row.path === path;
  const own = entry?.allowed ?? (isList ? '' : row.type.replace(/^list of /, ''));
  const words = [isList ? `a ${row.type} in [ ]` : '', own].filter((text) => text !== '').join(', each ');
  const limits = row.limits.filter((limit) => !limit.includes('fits'));
  return [words, ...limits].join('; ').replace(/`/g, '');
};

export { allowedAt };

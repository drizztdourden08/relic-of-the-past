/* @layer packages @kind logic */
import { fieldEntryOf } from '../../reference/fields/field-entry-of';
import type { FieldRow } from '../../reference/fields/field-row.type';
import { fieldRows } from '../../reference/fields/field-rows';
import { tableText } from '../table-text';

const isIn = (path: string, parent: string): boolean => {
  if (parent === '') return !path.includes('.') && !path.includes('[');
  return path === parent || path.startsWith(`${parent}.`) || path.startsWith(`${parent}[]`);
};

const neededText = ({ path, isNeeded, initial }: FieldRow, all: readonly FieldRow[]): string => {
  const only = [...new Set(all.filter((row) => row.path === path).flatMap((row) => row.only ?? []))].join(' or ');
  const base = isNeeded ? 'yes' : `no${initial === null ? '' : `, else \`${initial}\``}`;
  return only === '' ? base : `${base} (${only})`;
};

const fieldsTable = (parent: string): string => {
  const all = fieldRows();
  const rows = all.filter(({ path }, at) => isIn(path, parent) && all.findIndex((row) => row.path === path) === at).map((row) => {
    const entry = fieldEntryOf(row.path);
    if (entry === undefined) throw new Error(`The field "${row.path}" of mod.json has no entry in the guide.`);
    const limits = [entry.allowed ?? '', ...row.limits.filter((limit) => !limit.includes('fits'))].filter((text) => text !== '');
    return [`\`${row.path}\``, row.type, neededText(row, all), [entry.about, ...(limits.length === 0 ? [] : [`Allowed: ${limits.join('; ')}.`])].join(' ')];
  });
  if (rows.length === 0) throw new Error(`mod.json has no field "${parent}".`);
  return tableText(['Field', 'Type', 'Needed', 'Meaning'], rows);
};

export { fieldsTable };

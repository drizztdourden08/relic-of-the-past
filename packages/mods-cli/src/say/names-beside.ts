/* @layer packages @kind logic */
import { fieldRows } from '../reference/fields/field-rows';

const namesBeside = (field: string): string => {
  const path = field.replace(/\.\d+(?=\.|$)/g, '[]');
  const at = path.lastIndexOf('.');
  const parent = at < 0 ? '' : `${path.slice(0, at)}.`;
  const names = fieldRows().filter((row) => row.path.startsWith(parent) && !/[.[]/.test(row.path.slice(parent.length))).map((row) => row.path.slice(parent.length));
  return [...new Set(names)].join(', ');
};

export { namesBeside };

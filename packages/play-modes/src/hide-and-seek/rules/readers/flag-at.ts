/* @layer package @kind logic */
import type { Refuse } from '../refusal.type';

const flagAt = (value: unknown, field: string, refuse: Refuse): boolean => {
  if (typeof value !== 'boolean') refuse(field, value === undefined ? 'missing' : 'wrong-type');
  return value === true;
};

export { flagAt };

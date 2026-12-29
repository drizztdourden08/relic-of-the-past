/* @layer package @kind logic */
import type { Limit, Refuse } from '../refusal.type';

const listAt = (value: unknown, field: string, limit: Limit, refuse: Refuse): readonly unknown[] => {
  if (!Array.isArray(value)) {
    refuse(field, value === undefined ? 'missing' : 'wrong-type');
    return [];
  }
  if (value.length >= limit.min && value.length <= limit.max) return value;
  refuse(field, value.length < limit.min ? 'too-few' : 'too-many', limit);
  return [];
};

export { listAt };

/* @layer package @kind logic */
import type { Limit, RefusalReason, Refuse } from '../refusal.type';

const reasonOf = (value: number, { min, max }: Limit): RefusalReason | null => {
  if (Number.isNaN(value)) return 'wrong-type';
  if (value < min) return 'too-small';
  if (value > max) return 'too-large';
  return Number.isInteger(value) ? null : 'not-whole';
};

const numberAt = (value: unknown, field: string, limit: Limit, refuse: Refuse): number => {
  if (typeof value !== 'number') {
    refuse(field, value === undefined ? 'missing' : 'wrong-type', limit);
    return limit.min;
  }
  const reason = reasonOf(value, limit);
  if (reason !== null) refuse(field, reason, limit);
  return value;
};

export { numberAt };

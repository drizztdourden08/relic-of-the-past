/* @layer package @kind logic */
import type { Refuse } from '../refusal.type';

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);

const recordAt = (value: unknown, field: string, refuse: Refuse): Record<string, unknown> => {
  if (isRecord(value)) return value;
  refuse(field, value === undefined ? 'missing' : 'wrong-type');
  return {};
};

export { recordAt };

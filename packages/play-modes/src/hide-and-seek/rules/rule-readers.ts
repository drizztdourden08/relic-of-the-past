/* @layer package @kind logic */
import type { Limit, Refuse } from './refusal.type';

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);

const recordAt = (value: unknown, field: string, refuse: Refuse): Record<string, unknown> => {
  if (isRecord(value)) return value;
  refuse(field, value === undefined ? 'missing' : 'wrong-type');
  return {};
};

const choiceAt = <T extends string>(value: unknown, field: string, choices: readonly T[], refuse: Refuse): T | null => {
  const choice = choices.find((one) => one === value);
  if (choice !== undefined) return choice;
  refuse(field, value === undefined ? 'missing' : 'not-a-choice');
  return null;
};

const numberAt = (value: unknown, field: string, limit: Limit, refuse: Refuse): number => {
  const reason = value === undefined ? 'missing'
    : typeof value !== 'number' || Number.isNaN(value) ? 'wrong-type'
      : value < limit.min ? 'too-small'
        : value > limit.max ? 'too-large'
          : Number.isInteger(value) ? null : 'not-whole';
  if (reason !== null) refuse(field, reason, limit);
  return typeof value === 'number' ? value : limit.min;
};

const flagAt = (value: unknown, field: string, refuse: Refuse): boolean => {
  if (typeof value !== 'boolean') refuse(field, value === undefined ? 'missing' : 'wrong-type');
  return value === true;
};

const listAt = (value: unknown, field: string, limit: Limit, refuse: Refuse): readonly unknown[] => {
  if (!Array.isArray(value)) {
    refuse(field, value === undefined ? 'missing' : 'wrong-type');
    return [];
  }
  if (value.length >= limit.min && value.length <= limit.max) return value;
  refuse(field, value.length < limit.min ? 'too-few' : 'too-many', limit);
  return [];
};

const refuseTwice = (values: readonly unknown[], field: string, refuse: Refuse): void => {
  if (new Set(values).size < values.length) refuse(field, 'twice');
};

export { choiceAt, flagAt, listAt, numberAt, recordAt, refuseTwice };

/* @layer shared-game @kind logic */
import { fieldValueIs } from './field-value-is';
import type { FieldValue } from './setting-field.type';

const rangeText = (value: FieldValue | undefined): string => {
  if (value === undefined || !fieldValueIs.range(value)) return '';
  const [from, to] = value;
  return from === to ? String(from) : `${from}-${to}`;
};

export { rangeText };

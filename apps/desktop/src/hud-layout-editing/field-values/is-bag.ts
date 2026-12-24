/* @layer renderer-components @kind logic */
import type { FieldBag } from './field-values.type';

const isBag = (value: unknown): value is FieldBag =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export { isBag };

/* @layer package @kind logic */
import type { Fields } from './fields.type';

const isFields = (value: unknown): value is Fields => typeof value === 'object' && value !== null && !Array.isArray(value);

export { isFields };

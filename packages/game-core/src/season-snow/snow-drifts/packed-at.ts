/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS } from '../snow-field';
import type { FieldState } from '../snow-field';
import { valueAt } from '../snow-land/value-at';

const packedAt = ({ field }: FieldState, cell: number): number => valueAt(field.data, cell * FIELD_CHANNELS);

export { packedAt };

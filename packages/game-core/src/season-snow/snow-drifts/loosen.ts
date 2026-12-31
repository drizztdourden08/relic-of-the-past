/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS } from '../snow-field';
import type { FieldState } from '../snow-field';
import { valueAt } from '../snow-land/value-at';

const loosen = ({ field }: FieldState, cell: number, share: number): void => { field.data[cell * FIELD_CHANNELS] = valueAt(field.data, cell * FIELD_CHANNELS) * Math.max(0, 1 - share); };

export { loosen };

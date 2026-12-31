/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS, PILE } from '../snow-field';
import type { FieldState } from '../snow-field';
import { valueAt } from '../snow-land/value-at';

const pileAt = ({ field }: FieldState, cell: number): number => valueAt(field.data, cell * FIELD_CHANNELS + PILE);

export { pileAt };

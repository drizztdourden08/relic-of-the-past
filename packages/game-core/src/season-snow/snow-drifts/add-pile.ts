/* @layer bridge-wasm @kind logic */
import { FIELD_CHANNELS, PILE } from '../snow-field';
import type { FieldState } from '../snow-field';
import { valueAt } from '../snow-land/value-at';

const addPile = ({ field }: FieldState, cell: number, mass: number): void => { field.data[cell * FIELD_CHANNELS + PILE] = valueAt(field.data, cell * FIELD_CHANNELS + PILE) + mass; };

export { addPile };

/* @layer bridge-wasm @kind logic */
import type { FieldState } from '../snow-field';
import { HOLD } from '../snow-land';
import { valueAt } from '../snow-land/value-at';

const freshAt = ({ land, amount }: FieldState, cell: number): number => valueAt(land.hold, cell * HOLD.channels) * amount;

export { freshAt };

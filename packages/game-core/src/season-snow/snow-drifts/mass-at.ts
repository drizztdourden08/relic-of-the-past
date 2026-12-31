/* @layer bridge-wasm @kind logic */
import type { FieldState } from '../snow-field';
import { freshAt } from './fresh-at';
import { pileAt } from './pile-at';

const massAt = (state: FieldState, cell: number): number => Math.max(0, freshAt(state, cell) + pileAt(state, cell));

export { massAt };

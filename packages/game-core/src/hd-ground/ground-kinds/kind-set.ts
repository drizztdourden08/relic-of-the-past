/* @layer bridge-wasm @kind logic */
import { ROW_COLORS } from './ground-kinds.constants';

const kindSet = (...kinds: number[]): Uint8Array => Uint8Array.from({ length: ROW_COLORS }, (_, kind) => (kinds.includes(kind) ? 1 : 0));

export { kindSet };

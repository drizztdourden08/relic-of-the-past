/* @layer bridge-wasm @kind state */
import type { FloorBelow } from './empty-hole/hole-renderer';

const fluidNow: { parts: number; lands: readonly number[]; below: FloorBelow | null; zoom: number | null } = { parts: 0, lands: [], below: null, zoom: null };

export { fluidNow };

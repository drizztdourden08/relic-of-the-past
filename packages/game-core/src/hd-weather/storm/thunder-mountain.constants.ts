/* @layer bridge-wasm @kind constants */
import type { Pulse } from './storm.type';

const THUNDER_AREAS: ReadonlySet<number> = new Set([0x43, 0x45, 0x47]);
const MOUNTAIN_PULSES: readonly Pulse[] = [
  { start: 3, peak: 0.3, rise: 1, fall: 4 },
  { start: 36, peak: 0.8, rise: 2, fall: 13 },
  { start: 88, peak: 0.24, rise: 1, fall: 4 },
];
const GENTLE_MOUNTAIN_PULSES: readonly Pulse[] = [{ start: 36, peak: 0.3, rise: 18, fall: 46 }];

export { GENTLE_MOUNTAIN_PULSES, MOUNTAIN_PULSES, THUNDER_AREAS };

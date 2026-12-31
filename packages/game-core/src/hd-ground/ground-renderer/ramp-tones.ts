/* @layer bridge-wasm @kind logic */
import type { FiveBitColor } from './ground-renderer.type';
import { rampAt } from './ramp-at';

const rampTones = (ramp: readonly FiveBitColor[], count: number, step: number): FiveBitColor[] => Array.from({ length: count }, (_, at) => rampAt(ramp, at * step));

export { rampTones };

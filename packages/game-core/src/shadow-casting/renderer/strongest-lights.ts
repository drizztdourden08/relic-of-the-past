/* @layer bridge-wasm @kind logic */
import { FADE_SHARE } from './renderer.constants';
import type { ReachedLight } from './renderer.type';

const fadeAgainst = (weight: number, next: number, top: number): number => Math.min(1, Math.max(0, (weight - next) / Math.max(0.001, top * FADE_SHARE)));

const strongestLights = <T extends ReachedLight>(reached: readonly T[], limit: number): (T & { fade: number })[] => {
  const sorted = [...reached].sort((one, other) => other.weight - one.weight);
  const next = sorted[limit]?.weight ?? 0, top = sorted[0]?.weight ?? 0;
  return sorted.slice(0, limit).map((entry) => ({ ...entry, fade: fadeAgainst(entry.weight, next, top) }));
};

export { strongestLights };

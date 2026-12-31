/* @layer bridge-wasm @kind logic */
import { phaseOf, swayOf } from '../../shadow-casting/flame-sway';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { POWER } from './fire-pass.constants';

const powerOf = (texels: readonly number[], beat: string, flame: FlameNow): number => {
  const heat = POWER.heats.reduce((sum, at) => sum + (texels[at] ?? 0), 0) / POWER.heats.length;
  return (POWER.least + POWER.share * heat) * swayOf(phaseOf(beat), flame).strength;
};

export { powerOf };

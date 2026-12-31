/* @layer bridge-wasm @kind logic */
import { phaseOf, swayOf } from '../../shadow-casting/flame-sway';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { PIECE_FLOATS, POWER } from './fire-pass.constants';

const powerOf = (hearts: readonly number[], beat: string, flame: FlameNow): number => {
  const heat = hearts.reduce((sum, value, at) => (at % PIECE_FLOATS === POWER.heatAt ? sum + value : sum), 0) * (PIECE_FLOATS / hearts.length);
  return (POWER.least + POWER.share * heat) * swayOf(phaseOf(beat), flame).strength;
};

export { powerOf };

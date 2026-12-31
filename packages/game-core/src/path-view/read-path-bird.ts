/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import { LANDING_BITS, NINTH_LANDING, NO_BIRD } from './path-view.constants';
import type { PathBird } from './path-view.type';

const landingsIn = (bits: number): number[] => LANDING_BITS.filter((landing) => ((bits >> landing) & 1) === 1);

const readPathBird = (core: DevCore): PathBird => {
  const base = coreNumberCall(core, 'WasmPathBird');
  if (base <= 0) return NO_BIRD;
  const word = (at: number): number => (core.HEAPU8[base + at] ?? 0) | ((core.HEAPU8[base + at + 1] ?? 0) << 8);
  const ninth = word(6) === 0 ? [] : [NINTH_LANDING];
  return { fromLight: [...landingsIn(word(0)), ...ninth], fromDark: landingsIn(word(2)), hearsRabbit: word(4) !== 0 };
};

export { readPathBird };

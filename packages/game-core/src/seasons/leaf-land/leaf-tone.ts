/* @layer bridge-wasm @kind logic */
import { HUE_STEPS, LEAF_TONES, ODD_TONES } from './leaf-land.constants';
import type { LeafDice, LeafTree } from './leaf-land.type';

const hueOf = (dice: number): number => HUE_STEPS.filter((step) => dice >= step).length;

const leafTone = ({ first, second }: Pick<LeafTree, 'first' | 'second'>, isDark: boolean, { next }: LeafDice): number => {
  const odd = next(), part = next(), found = isDark ? undefined : ODD_TONES.find(({ until }) => odd < until);
  if (found) return found.tone;
  const base = isDark ? LEAF_TONES.dark : 0;
  if (part < 0.1) return base + LEAF_TONES.green;
  if (part < 0.2) return base + LEAF_TONES.hues - 1;
  return base + (part < 0.42 + second * 0.1 ? hueOf((first + 0.3 + second * 0.35) % 1) : hueOf(first));
};

export { leafTone };

/* @layer bridge-wasm @kind logic */
import { LEAF_TONES } from './leaf-land.constants';
import type { LeafTree } from './leaf-land.type';

const petalTone = ({ second }: Pick<LeafTree, 'second'>, isDark: boolean): number => {
  const { lightPetals: [white, pink], darkPetals: [violet, magenta, teal] } = LEAF_TONES;
  if (!isDark) return second < 0.4 ? white : pink;
  if (second < 0.36) return violet;
  return second < 0.7 ? magenta : teal;
};

export { petalTone };

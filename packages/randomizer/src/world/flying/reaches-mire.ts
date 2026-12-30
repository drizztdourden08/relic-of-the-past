/* @layer shared-game @kind logic */
import { MIRE_LANDING } from './flying-places.constants';
import type { Flying } from './flying.type';

const reachesMire = ({ light, dark }: Pick<Flying, 'light' | 'dark'>): boolean =>
  light.landings.includes(MIRE_LANDING) || (!dark.onlyBeen && dark.landings.includes(MIRE_LANDING));

export { reachesMire };

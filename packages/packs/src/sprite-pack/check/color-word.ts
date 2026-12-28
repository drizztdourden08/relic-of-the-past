/* @layer shared-storage @kind logic */
import { DROPPED_BITS, GREEN_SHIFT, BLUE_SHIFT } from './color-word.constants';

const colorWord = (red: number, green: number, blue: number): number =>
  (red >> DROPPED_BITS) | ((green >> DROPPED_BITS) << GREEN_SHIFT) | ((blue >> DROPPED_BITS) << BLUE_SHIFT);

export { colorWord };

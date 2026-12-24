/* @layer renderer-components @kind logic */
import type { PartSpot } from './hidden-part.type';

const sameSpot = (one: PartSpot, other: PartSpot): boolean =>
  one.screen === other.screen && one.element === other.element;

export { sameSpot };

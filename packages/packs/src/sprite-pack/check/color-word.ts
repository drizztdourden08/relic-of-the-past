/* @layer shared-storage @kind logic */
const DROPPED_BITS = 3;

const GREEN_SHIFT = 5;

const BLUE_SHIFT = 10;

const colorWord = (red: number, green: number, blue: number): number =>
  (red >> DROPPED_BITS) | ((green >> DROPPED_BITS) << GREEN_SHIFT) | ((blue >> DROPPED_BITS) << BLUE_SHIFT);

export { colorWord };

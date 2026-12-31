/* @layer bridge-wasm @kind logic */
import { EASE_SHARE, FULL_SPEED } from './flight-frames.constants';

const eased = (time: number): number => {
  if (time < EASE_SHARE) return (FULL_SPEED * time * time) / (2 * EASE_SHARE);
  if (time > 1 - EASE_SHARE) return 1 - (FULL_SPEED * (1 - time) ** 2) / (2 * EASE_SHARE);
  return FULL_SPEED * (time - EASE_SHARE / 2);
};

export { eased };

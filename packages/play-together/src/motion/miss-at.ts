/* @layer shared-together @kind logic */
import { EASE_MS } from './motion.constants';
import type { Miss } from './motion.type';

const missAt = ({ x, y, since }: Miss, now: number): { x: number; y: number } => {
  const share = Math.max(0, 1 - (now - since) / EASE_MS);
  return { x: x * share, y: y * share };
};

export { missAt };

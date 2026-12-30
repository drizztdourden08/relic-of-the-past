/* @layer shared-game @kind logic */
import type { SeedParts } from '../seed-parts.type';
import { rabbitGroundOf } from './rabbit-ground-of';

const tricksThatWork = (tricks: readonly string[], seed: Pick<SeedParts, 'enemyNumbers' | 'flying'>): string[] => {
  const { canDie, landsByBird } = rabbitGroundOf(seed);
  const stands: Readonly<Record<string, boolean>> = { 'surf-state': canDie && !landsByBird, 'bunny-revival': canDie };
  return tricks.filter((trick) => stands[trick] !== false);
};

export { tricksThatWork };

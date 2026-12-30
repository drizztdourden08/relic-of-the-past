/* @layer shared-game @kind logic */
import { ENEMY_GROUND, ENEMY_PLACES } from '@rotp/game-data';

const standsOn = (type: number, ground: number): boolean => {
  const { flies, wide } = ENEMY_PLACES.kinds[type] ?? {};
  if (flies) return true;
  return ground === ENEMY_GROUND.any || (ground === ENEMY_GROUND.slim && !wide);
};

export { standsOn };

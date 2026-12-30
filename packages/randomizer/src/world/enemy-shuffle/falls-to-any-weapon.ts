/* @layer shared-game @kind logic */
import { ENEMY_PLACES } from '@rotp/game-data';
import { MOST_HEALTH_ADDED } from './enemy-choices.constants';

const fallsToAnyWeapon = (type: number, own: number): boolean => {
  const { safe, health = 0 } = ENEMY_PLACES.kinds[type] ?? {};
  return safe === true && health <= Math.max(MOST_HEALTH_ADDED, ENEMY_PLACES.kinds[own]?.health ?? 0);
};

export { fallsToAnyWeapon };

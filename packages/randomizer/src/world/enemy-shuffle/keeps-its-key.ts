/* @layer shared-game @kind logic */
import { ENEMY_PLACES } from '@rotp/game-data';

const keepsItsKey = (type: number): boolean => {
  const { safe, splits } = ENEMY_PLACES.kinds[type] ?? {};
  return safe === true && splits !== true;
};

export { keepsItsKey };

/* @layer shared-game @kind logic */
import { ENEMY_PLACES, all } from '@rotp/game-data';
import type { CheckSpot } from '../pots';
import type { SeedEnemies } from './enemy-shuffle.type';

const enemyKeySpotsOf = (enemies: SeedEnemies | undefined): Readonly<Record<string, CheckSpot>> => {
  const spots = (enemies?.keys ?? []).flatMap(([room, holder]) => {
    const place = ENEMY_PLACES.rooms[room]?.places.find(({ entry }) => entry === holder);
    const check = all('check').find(({ kind, gameId }) => kind === 'keyDrop' && gameId.roomId === room);
    if (place === undefined || check === undefined) return [];
    const spot: CheckSpot = { room, x: place.x, y: place.y, floor: place.floor === 1 ? 1 : 0 };
    return [[check.id, spot] as const];
  });
  return Object.fromEntries(spots);
};

export { enemyKeySpotsOf };

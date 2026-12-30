/* @layer shared-game @kind constants */
import placesJson from '../../../data/enemy-places.json';
import type { EnemyPlaces } from './enemy-places.type';

const ENEMY_PLACES = placesJson as unknown as EnemyPlaces;

const ENEMY_GROUND = { any: 0, slim: 1, air: 2 } as const;

export { ENEMY_GROUND, ENEMY_PLACES };

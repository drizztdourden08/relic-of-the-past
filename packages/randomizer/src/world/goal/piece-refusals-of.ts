/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { BOSS_PLACES } from '../boss-spots/boss-places.constants';
import { NO_LIMIT } from './goal-numbers.constants';
import type { LocationKey } from '../location-key.type';
import type { World } from '../world.type';

const piecelessDungeonSpots = ({ dungeons, regions }: World, perDungeon: number, seed: string): LocationKey[] =>
  [...dungeons.values()].flatMap(({ id, regions: own }) => {
    const spots = own.flatMap((region) => regions.get(region)?.locations ?? []).filter(({ prize }) => !prize).map(({ key }) => key);
    return createRng(`${seed}:goal:spots:${id}`).shuffle(spots).slice(perDungeon);
  });

const pieceRefusalsOf = (world: World): ReadonlySet<LocationKey> => {
  const { goalPieces } = world.options;
  if (goalPieces === undefined) return new Set();
  const { onBoss, perDungeon, seed } = goalPieces;
  return new Set([
    ...(onBoss ? [] : BOSS_PLACES.map(({ location }) => location)),
    ...(perDungeon === NO_LIMIT ? [] : piecelessDungeonSpots(world, perDungeon, seed)),
  ]);
};

export { pieceRefusalsOf };

/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { isSlotKey } from '../../location-key';
import type { LocationKey } from '../../location-key';
import { MINIGAME_PLACES } from '../places';
import type { MinigameWorld } from './minigame-world.type';

const minigameSlotsOfRegion = (minigames: MinigameWorld | undefined, region: RegionId): readonly LocationKey[] =>
  (minigames === undefined ? [] : MINIGAME_PLACES.filter((game) => game.region === region)
    .flatMap(({ locations }) => locations.filter((key) => isSlotKey(key) && minigames.present.includes(key))));

export { minigameSlotsOfRegion };

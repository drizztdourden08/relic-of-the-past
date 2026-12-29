/* @layer shared-game @kind types */
import type { RegionId } from '@rotp/game-data';
import type { LocationKey } from '../../location-key';
import type { MinigameId } from '../minigame.type';

interface MinigamePlaces {
  id: MinigameId;
  label: string;
  region: RegionId;
  record: string;
  locations: readonly LocationKey[];
}

interface MinigamePlace {
  game: MinigamePlaces;
  number: number;
}

export type { MinigamePlace, MinigamePlaces };

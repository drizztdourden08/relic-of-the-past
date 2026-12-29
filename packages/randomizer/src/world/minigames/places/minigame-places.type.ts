/* @layer shared-game @kind types */
import type { RegionId } from '@rotp/game-data';
import type { LocationKey } from '../../location-key';
import type { MinigameId } from '../minigame.type';

interface MinigamePlaces {
  id: MinigameId;
  /** The English name an online room shows, before the number of the item. */
  label: string;
  region: RegionId;
  /** The record whose name the player's language has. */
  record: string;
  /** The place of each item, the first item first. */
  locations: readonly LocationKey[];
}

interface MinigamePlace {
  game: MinigamePlaces;
  /** Counted from 1. */
  number: number;
}

export type { MinigamePlace, MinigamePlaces };

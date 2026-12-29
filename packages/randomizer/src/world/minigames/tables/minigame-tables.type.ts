/* @layer shared-game @kind types */
import type { MinigameId, PriceList, ResultList } from '../minigame.type';
import type { ArcherySettings, ListGameId } from '../settings/minigame-settings.type';

/** Everything the core needs for the games the seed changes. */
interface MinigameTables {
  results: readonly { game: ListGameId; list: ResultList; chests: number; seconds: number }[];
  prices: readonly { game: MinigameId; list: PriceList }[];
  archery?: ArcherySettings;
}

export type { MinigameTables };

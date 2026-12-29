/* @layer package @kind types */
import type { HideGame } from '../game/hide-game.type';

interface PlaceAsk {
  game: Pick<HideGame, 'round' | 'rules'>;
  me: string;
  other: string;
  isSamePlace: boolean;
}

export type { PlaceAsk };

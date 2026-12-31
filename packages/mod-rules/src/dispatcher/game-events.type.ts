/* @layer packages @kind logic */
import type { GAME_EVENTS } from '../box/hooks.constants';

type GameEventName = (typeof GAME_EVENTS)[number];

interface GameEvent { hook: GameEventName; value: number; about: number }

interface SeenGame {
  place: number;
  sprites: readonly number[];
  receipts: readonly number[];
}

export type { GameEvent, GameEventName, SeenGame };

/* @layer package @kind types */
import type { OverRound, RoundState } from '../round/round-state.type';
import type { HideRules } from '../rules/hide-rules.type';

interface HidePlayer {
  id: string;
  awaySince: number | null;
}

type GameEnd = 'rounds' | 'everybody-hid' | 'points' | 'stopped';

interface HideGame {
  rules: HideRules;
  seed: string;
  now: number;
  players: readonly HidePlayer[];
  order: readonly string[];
  round: RoundState;
  results: readonly OverRound[];
  end: GameEnd | null;
}

interface HideGameSetup {
  rules: HideRules;
  players: readonly string[];
  seed: string;
  firstHider?: string;
}

type PlayerEventKind = 'found' | 'join' | 'leave' | 'lost' | 'back';

type TableEventKind = 'time' | 'start' | 'hidden' | 'next' | 'stop';

interface PlayerEvent {
  kind: PlayerEventKind;
  at: number;
  player: string;
}

interface TableEvent {
  kind: TableEventKind;
  at: number;
}

type HideEvent = PlayerEvent | TableEvent;

type StartRefusal = 'not-waiting' | 'too-few' | 'hider-away' | 'game-over';

type PlayerHandler = (game: HideGame, player: string) => HideGame;

type TableHandler = (game: HideGame) => HideGame;

interface DueChange {
  at: number;
  run: TableHandler;
}

export type {
  DueChange, GameEnd, HideEvent, HideGame, HideGameSetup, HidePlayer, PlayerEventKind, PlayerHandler, StartRefusal, TableEventKind,
  TableHandler,
};

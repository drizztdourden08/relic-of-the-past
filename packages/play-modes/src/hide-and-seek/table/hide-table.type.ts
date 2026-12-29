/* @layer package @kind types */
import type { HideEvent, HideGameSetup } from '../game/hide-game.type';

interface HideTable {
  id: string;
  host: string;
  setup: HideGameSetup;
  events: readonly HideEvent[];
  ready: readonly string[];
}

type AskKind = 'join' | 'leave' | 'start' | 'hidden' | 'ready' | 'stop' | 'found';

interface TableAsk {
  from: string;
  want: AskKind;
  at: number;
  player?: string;
}

type AskHandler = (table: HideTable, ask: TableAsk) => HideTable;

export type { AskHandler, AskKind, HideTable, TableAsk };

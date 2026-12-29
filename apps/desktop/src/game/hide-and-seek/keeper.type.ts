/* @layer bridge-wasm @kind types */
import type { AskKind, HideNote, HideRules, HideTable } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';

interface KeeperEvents {
  note: (from: string, note: HideNote) => void;
  piece: (from: string, bytes: Uint8Array) => void;
}

interface ToldTable {
  table: HideTable;
  now: number;
}

interface AskedFor {
  from: string;
  want: AskKind;
  player?: string;
}

interface TableKeeper {
  now: () => number;
  table: () => HideTable | null;
  isHost: () => boolean;
  open: (rules: HideRules) => void;
  answer: (asked: AskedFor) => void;
  hear: (from: string, told: ToldTable) => void;
  away: (player: string) => void;
  tick: () => void;
}

interface Keeper {
  me: string;
  now: () => number;
  table: () => HideTable | null;
  open: (rules: HideRules) => void;
  ask: (want: AskKind, player?: string) => void;
  tell: (note: HideNote, to?: string) => void;
  sendPiece: (bytes: Uint8Array) => void;
  poses: () => ReadonlyMap<string, Pose>;
  tick: () => void;
  close: () => void;
}

export type { AskedFor, Keeper, KeeperEvents, TableKeeper, ToldTable };

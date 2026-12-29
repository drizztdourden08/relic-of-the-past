/* @layer bridge-wasm @kind types */
import type { AskKind, HideNote, HideRules, HideTable } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';

interface KeeperEvents {
  note: (from: string, note: HideNote) => void;
  piece: (from: string, bytes: Uint8Array) => void;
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

export type { Keeper, KeeperEvents };
